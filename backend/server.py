import logging
import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import AsyncIterator, List, Optional

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request, status
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, Field
from starlette.middleware.cors import CORSMiddleware


load_dotenv()
logger = logging.getLogger(__name__)


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str = Field(min_length=1, max_length=100)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str = Field(min_length=1, max_length=100)


def configured_origins() -> List[str]:
    origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
    return [origin.strip() for origin in origins if origin.strip()]


def database(request: Request):
    db = getattr(request.app.state, "db", None)
    if db is None:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Database is not configured.",
        )
    return db


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    mongo_url = os.getenv("MONGO_URL")
    db_name = os.getenv("DB_NAME")
    app.state.mongo_client: Optional[AsyncIOMotorClient] = None
    app.state.db = None

    if mongo_url and db_name:
        app.state.mongo_client = AsyncIOMotorClient(mongo_url)
        app.state.db = app.state.mongo_client[db_name]
    else:
        logger.warning("MongoDB is not configured; status endpoints are disabled.")

    yield

    if app.state.mongo_client:
        app.state.mongo_client.close()


def create_app() -> FastAPI:
    app = FastAPI(title="t_fx API", version="1.0.0", lifespan=lifespan)
    api_router = APIRouter(prefix="/api")

    @api_router.get("/")
    async def root():
        return {"message": "t_fx API"}

    @api_router.get("/health")
    async def health(request: Request):
        return {"status": "ok", "database_configured": getattr(request.app.state, "db", None) is not None}

    @api_router.post("/status", response_model=StatusCheck, status_code=status.HTTP_201_CREATED)
    async def create_status_check(payload: StatusCheckCreate, request: Request):
        status_check = StatusCheck(**payload.model_dump())
        document = status_check.model_dump(mode="json")
        await database(request).status_checks.insert_one(document)
        return status_check

    @api_router.get("/status", response_model=List[StatusCheck])
    async def get_status_checks(request: Request):
        checks = await database(request).status_checks.find({}, {"_id": 0}).to_list(1000)
        return checks

    app.include_router(api_router)
    app.add_middleware(
        CORSMiddleware,
        allow_credentials=True,
        allow_origins=configured_origins(),
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type", "Authorization"],
    )
    return app


app = create_app()

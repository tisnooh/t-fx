import logging
import os
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from typing import AsyncIterator, List, Optional

import httpx
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request, status
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, ConfigDict, EmailStr, Field
from starlette.middleware.cors import CORSMiddleware


load_dotenv()
logger = logging.getLogger(__name__)


class ActivationRequest(BaseModel):
    model_config = ConfigDict(extra="ignore", str_strip_whitespace=True)

    tradingview_username: str = Field(min_length=1, max_length=100)
    email: EmailStr = Field(max_length=254)
    telegram_username: Optional[str] = Field(default=None, max_length=100)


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

    @api_router.post("/activation", status_code=status.HTTP_202_ACCEPTED)
    async def submit_activation(payload: ActivationRequest):
        bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
        chat_id = os.getenv("TELEGRAM_CHAT_ID")
        if not bot_token or not chat_id:
            logger.warning("Telegram notification is not configured")
            raise HTTPException(status_code=503, detail="Activation indisponible. Contactez le support.")

        text = (
            "🔔 Nouvelle activation t_fx Pro\n\n"
            f"TradingView : {payload.tradingview_username}\n"
            f"Email : {payload.email}\n"
            f"Telegram : {payload.telegram_username or 'non renseigné'}"
        )
        url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
        try:
            async with httpx.AsyncClient(timeout=10) as client:
                response = await client.post(url, json={"chat_id": chat_id, "text": text})
                response.raise_for_status()
                if response.json().get("ok") is not True:
                    raise ValueError("Telegram rejected notification")
        except (httpx.HTTPError, ValueError, AttributeError) as exc:
            logger.error("Failed to send Telegram notification")
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Notification Telegram indisponible. Réessayez ou contactez le support.",
            ) from exc

        return {"status": "sent", "telegram_sent": True}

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

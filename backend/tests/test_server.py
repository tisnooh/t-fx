from fastapi.testclient import TestClient

from server import create_app


def test_health_endpoint_is_available_without_mongodb(monkeypatch):
    monkeypatch.delenv("MONGO_URL", raising=False)
    monkeypatch.delenv("DB_NAME", raising=False)

    with TestClient(create_app()) as client:
        response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database_configured": False}


def test_status_endpoint_requires_a_configured_database(monkeypatch):
    monkeypatch.delenv("MONGO_URL", raising=False)
    monkeypatch.delenv("DB_NAME", raising=False)

    with TestClient(create_app()) as client:
        response = client.post("/api/status", json={"client_name": "landing-page"})

    assert response.status_code == 503

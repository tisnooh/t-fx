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


def test_activation_endpoint_fails_when_telegram_is_not_configured(monkeypatch):
    monkeypatch.delenv("TELEGRAM_BOT_TOKEN", raising=False)
    monkeypatch.delenv("TELEGRAM_CHAT_ID", raising=False)

    with TestClient(create_app()) as client:
        response = client.post(
            "/api/activation",
            json={"tradingview_username": "t2o130", "email": "test@example.com"},
        )

    assert response.status_code == 503


def test_activation_endpoint_rejects_invalid_email(monkeypatch):
    with TestClient(create_app()) as client:
        response = client.post(
            "/api/activation",
            json={"tradingview_username": "t2o130", "email": "not-an-email"},
        )

    assert response.status_code == 422


def test_activation_rejects_whitespace_and_oversized_input():
    with TestClient(create_app()) as client:
        for username in ["   ", "x" * 101]:
            response = client.post("/api/activation", json={"tradingview_username": username, "email": "test@example.com"})
            assert response.status_code == 422


def test_activation_rejects_null_and_malformed_json():
    with TestClient(create_app()) as client:
        for body in ["null", "{", "[]"]:
            response = client.post("/api/activation", content=body, headers={"Content-Type": "application/json"})
            assert response.status_code == 422


def test_activation_notification_delivery(monkeypatch):
    import httpx
    import server
    monkeypatch.setenv("TELEGRAM_BOT_TOKEN", "test-token")
    monkeypatch.setenv("TELEGRAM_CHAT_ID", "test-chat")
    real_client = httpx.AsyncClient
    for payload, expected in [({"ok": True}, 202), ({"ok": False}, 502)]:
        def handler(request):
            return httpx.Response(200, json=payload)
        monkeypatch.setattr(server.httpx, "AsyncClient", lambda **kwargs: real_client(transport=httpx.MockTransport(handler), **kwargs))
        with TestClient(create_app()) as client:
            response = client.post("/api/activation", json={"tradingview_username": "example", "email": "test@example.com"})
        assert response.status_code == expected


def test_activation_notification_timeout(monkeypatch):
    import httpx
    import server
    monkeypatch.setenv("TELEGRAM_BOT_TOKEN", "test-token")
    monkeypatch.setenv("TELEGRAM_CHAT_ID", "test-chat")
    real_client = httpx.AsyncClient
    def handler(request):
        raise httpx.ReadTimeout("timeout")
    monkeypatch.setattr(server.httpx, "AsyncClient", lambda **kwargs: real_client(transport=httpx.MockTransport(handler), **kwargs))
    with TestClient(create_app()) as client:
        response = client.post("/api/activation", json={"tradingview_username": "example", "email": "test@example.com"})
    assert response.status_code == 502

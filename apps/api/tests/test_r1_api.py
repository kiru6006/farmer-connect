from fastapi.testclient import TestClient

from src.core.store import store
from src.main import app

client = TestClient(app)


def setup_function() -> None:
    store.reset()


def test_otp_rate_limit_and_verify() -> None:
    phone = "9876543210"
    for _ in range(3):
        r = client.post("/api/v1/auth/otp/request", json={"phone": phone})
        assert r.status_code == 200
    r4 = client.post("/api/v1/auth/otp/request", json={"phone": phone})
    assert r4.status_code == 429

    v = client.post("/api/v1/auth/otp/verify", json={"phone": phone, "otp": "123456"})
    assert v.status_code == 200
    assert v.json()["token_type"] == "bearer"


def test_two_step_scheme_publish_and_deterministic_matcher() -> None:
    d = client.post(
        "/api/v1/admin/schemes/drafts",
        json={
            "scheme_code": "TN-TEST-01",
            "name_en": "Test Seed Subsidy",
            "name_ta": "விதை மானியம்",
            "source_url": "https://www.tnagrisnet.tn.gov.in/",
            "edited_by": "editor-99",
            "rules": [{"field": "farmer_category", "allowed": ["small"], "reason": "Small farmers only"}],
        },
    )
    assert d.status_code == 200

    # Editor cannot self-verify
    self_v = client.post("/api/v1/admin/schemes/TN-TEST-01/verify", json={"verified_by": "editor-99"})
    assert self_v.status_code == 403

    # Distinct verifier succeeds
    ok_v = client.post("/api/v1/admin/schemes/TN-TEST-01/verify", json={"verified_by": "verifier-07"})
    assert ok_v.status_code == 200
    assert ok_v.json()["publication_status"] == "PUBLISHED"

    m = client.post(
        "/api/v1/me/scheme-matches",
        json={"farmer_category": "small", "land_band": "under_2.5", "water_source": "borewell"},
    )
    assert m.status_code == 200
    codes = {x["scheme_code"]: x["eligible"] for x in m.json()["matches"]}
    assert codes["TN-TEST-01"] is True
    assert codes["TN-PMKSY-MI"] is True


def test_grievance_idempotency_and_websocket_chat() -> None:
    missing = client.post(
        "/api/v1/grievances",
        json={"reported_by": "F-001", "category": "Water", "title": "Canal blocked", "district_id": "TN-DPI"},
    )
    assert missing.status_code == 400

    headers = {"Idempotency-Key": "idem-001"}
    g1 = client.post(
        "/api/v1/grievances",
        headers=headers,
        json={"reported_by": "F-001", "category": "Water", "title": "Canal blocked", "district_id": "TN-DPI"},
    )
    g2 = client.post(
        "/api/v1/grievances",
        headers=headers,
        json={"reported_by": "F-001", "category": "Water", "title": "Canal blocked", "district_id": "TN-DPI"},
    )
    assert g1.status_code == 200
    assert g1.json()["id"] == g2.json()["id"]

    with client.websocket_connect("/ws/v1/chat") as ws:
        ws.send_json({"conversation_id": "c1", "sender_id": "F-001", "body": "வணக்கம்", "client_msg_id": "m-1"})
        resp = ws.receive_json()
        assert resp["ack"] is True
        assert resp["client_msg_id"] == "m-1"

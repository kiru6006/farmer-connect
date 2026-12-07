from fastapi.testclient import TestClient

from src.core.store import store
from src.main import app

client = TestClient(app)


def setup_function() -> None:
    store.reset()
    for attr in ("livestock", "vets"):
        if hasattr(store, attr):
            delattr(store, attr)


def test_ai_gateway_pii_redaction_and_citation() -> None:
    r = client.post(
        "/api/v1/ai/ask",
        json={"query": "My phone is 9876543210, explain PMKSY drip irrigation subsidy", "lang": "en"},
    )
    assert r.status_code == 200
    body = r.json()
    assert body["pii_redacted"] is True
    assert "9876543210" not in body["sanitized_query"]
    assert body["refused"] is False
    assert len(body["citations"]) == 1


def test_ai_gateway_hard_refusals() -> None:
    vet = client.post("/api/v1/ai/ask", json={"query": "What antibiotic dosage should I inject for cow fever?"})
    assert vet.status_code == 200
    assert vet.json()["refused"] is True
    assert vet.json()["refusal_reason"] == "SAFETY_GUARDRAIL_EXPERT_REFERRAL"

    ooc = client.post("/api/v1/ai/ask", json={"query": "Who won the cricket match yesterday?"})
    assert ooc.status_code == 200
    assert ooc.json()["refused"] is True
    assert ooc.json()["refusal_reason"] == "OUT_OF_VERIFIED_CORPUS"


def test_livestock_register_and_vets() -> None:
    r = client.post(
        "/api/v1/livestock",
        json={"owner_id": "F-001", "species": "goat", "breed": "Kanni Adu", "head_count": 6, "next_due_date": "2026-12-22"},
    )
    assert r.status_code == 200
    vets = client.get("/api/v1/vets?district_id=TN-DPI").json()
    assert len(vets) == 1

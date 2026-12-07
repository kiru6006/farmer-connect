from fastapi.testclient import TestClient

from src.core.store import store
from src.main import app

client = TestClient(app)


def setup_function() -> None:
    store.reset()
    for attr in ("incidents", "help_posts", "moderation_items"):
        if hasattr(store, attr):
            delattr(store, attr)


def test_grievance_timeline_and_endorse() -> None:
    r = client.post(
        "/api/v1/grievances/G-01/events",
        json={"event_type": "ESCALATED", "actor_id": "MOD-01", "note": "SLA > 3 days", "ref_no": "TN-ESC-99"},
    )
    assert r.status_code == 200
    assert r.json()["status"] == "ESCALATED"
    assert len(r.json()["timeline"]) == 3

    e = client.post("/api/v1/grievances/G-01/endorse")
    assert e.status_code == 200
    assert e.json()["endorsements"] == 43


def test_incident_loss_estimation_and_disclaimer() -> None:
    r = client.post(
        "/api/v1/incidents",
        json={
            "reported_by": "F-001",
            "incident_type": "wildlife",
            "district_id": "TN-KGI",
            "crop_or_animal": "Mango",
            "affected_acres": 2.0,
            "damage_percent": 50,
            "input_cost_per_acre_inr": 50000,
        },
    )
    assert r.status_code == 200
    body = r.json()
    assert body["estimated_loss_inr"] == 50000.0
    assert body["indicative_relief_band_inr"] == 27000.0
    assert "NOT an approved compensation" in body["disclaimer_en"]


def test_mutual_assistance_and_moderation_audit() -> None:
    p = client.post(
        "/api/v1/assistance/posts",
        json={
            "posted_by": "F-002",
            "post_type": "OFFER",
            "category": "equipment",
            "title_en": "Free Power Sprayer Sharing (Weekend)",
            "title_ta": "இலவச தெளிப்பான் பகிர்வு",
            "district_id": "TN-DPI",
        },
    )
    assert p.status_code == 200
    assert p.json()["is_free"] is True

    m = client.post(
        "/api/v1/admin/moderation/MOD-ITEM-01/resolve",
        json={"resolved_by": "MOD-01", "outcome": "REMOVED", "reason": "Unsafe dosage claim"},
    )
    assert m.status_code == 200
    assert m.json()["outcome"] == "REMOVED"

    audits = client.get("/api/v1/admin/audit").json()
    assert any(a["action"] == "MODERATION_REMOVED" for a in audits)

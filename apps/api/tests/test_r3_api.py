from fastapi.testclient import TestClient

from src.core.store import store
from src.main import app

client = TestClient(app)


def setup_function() -> None:
    store.reset()
    for attr in ("fpo_listings", "water_resources"):
        if hasattr(store, attr):
            delattr(store, attr)


def test_nursery_listing_requires_licence_and_supports_enquiry() -> None:
    bad = client.post(
        "/api/v1/marketplace/listings",
        json={
            "org_name": "Test Nursery",
            "category": "nursery",
            "title_en": "Mango Saplings",
            "title_ta": "மாங்கன்றுகள்",
            "quantity_kg": 500,
            "indicative_price_inr_per_kg": 80,
            "district_id": "TN-KGI",
        },
    )
    assert bad.status_code == 400

    ok = client.post(
        "/api/v1/marketplace/listings",
        json={
            "org_name": "Krishnagiri Nursery FPC",
            "category": "nursery",
            "title_en": "Certified Mango Saplings",
            "title_ta": "சான்றளிக்கப்பட்ட மாங்கன்றுகள்",
            "quantity_kg": 500,
            "indicative_price_inr_per_kg": 80,
            "district_id": "TN-KGI",
            "licence_number": "TN-HORT-2026-99",
        },
    )
    assert ok.status_code == 200
    assert ok.json()["payment_supported"] is False

    enq = client.post(
        f"/api/v1/marketplace/listings/{ok.json()['id']}/enquiries",
        json={"buyer_name": "Co-op Buyer", "requested_qty_kg": 200, "note": "Need delivery info"},
    )
    assert enq.status_code == 200


def test_water_resources_list() -> None:
    r = client.get("/api/v1/water-resources?district_id=TN-DPI")
    assert r.status_code == 200
    assert len(r.json()) == 1
    assert r.json()[0]["needs_desilting"] is True

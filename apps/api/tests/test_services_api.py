from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_17_service_categories_and_tamil_synonym_search() -> None:
    cats = client.get("/api/v1/services/categories").json()
    assert len(cats) == 17

    # Tamil synonym search: ஜேசிபி -> JCB/Borewell, கால்நடை மருத்துவர் -> Vet, அறுவடை இயந்திரம் -> Harvester
    jcb = client.get("/api/v1/services/search", params={"q": "ஜேசிபி"}).json()
    assert len(jcb) >= 1
    vet = client.get("/api/v1/services/search", params={"q": "கால்நடை மருத்துவர்"}).json()
    assert len(vet) >= 1
    harv = client.get("/api/v1/services/search", params={"q": "அறுவடை இயந்திரம்"}).json()
    assert len(harv) >= 1
    free_srv = client.get("/api/v1/services/search", params={"free_only": True}).json()
    assert len(free_srv) >= 1


def test_tamil_voice_service_request_extraction() -> None:
    r = client.post(
        "/api/v1/services/voice/extract",
        json={
            "transcript": "எனக்கு தர்மபுரி மாவட்டம் நல்லம்பள்ளி பகுதியில் ஐந்து ஏக்கர் நிலத்தில் நெல் அறுவடை செய்ய ஹார்வெஸ்டர் வேண்டும். அடுத்த வாரம் தேவை."
        },
    )
    assert r.status_code == 200
    ext = r.json()["extracted"]
    assert ext["category_code"] == "MACHINERY"
    assert ext["subcategory"] == "Paddy Harvester"
    assert ext["district"] == "Dharmapuri"
    assert ext["taluk"] == "Nallampalli"
    assert ext["acres"] == 5.0
    assert ext["preferred_time"] == "Next Week"
    assert r.json()["requires_confirmation"] is True


def test_full_farmer_request_quote_booking_and_verification_workflow() -> None:
    prov = client.post(
        "/api/v1/services/providers",
        json={
            "name": "Nallampalli Agri Harvesters",
            "provider_type": "MACHINERY_OWNER",
            "category_code": "MACHINERY",
            "subcategories": ["Paddy Harvester"],
            "district": "Dharmapuri",
            "taluk": "Nallampalli",
            "village": "Nallampalli",
            "pricing_summary": "₹2,100/acre incl. operator",
        },
    ).json()
    assert prov["verification_level"] == "BASIC_PROFILE"

    v = client.patch(
        f"/api/v1/services/providers/{prov['id']}/verify",
        params={"level": "BUSINESS_VERIFIED"},
        headers={"X-Role": "BLOCK_MOD"},
    )
    assert v.status_code == 200
    assert v.json()["verification_level"] == "BUSINESS_VERIFIED"

    req = client.post(
        "/api/v1/services/requests",
        json={
            "farmer_name": "Murugan",
            "category_code": "MACHINERY",
            "subcategory": "Paddy Harvester",
            "description": "Need paddy harvester for 5 acres next week",
            "district": "Dharmapuri",
            "taluk": "Nallampalli",
            "village": "Nallampalli",
            "details": {"acres": 5, "operator_included": True},
        },
    ).json()
    assert req["status"] == "SUBMITTED"

    quote = client.post(
        f"/api/v1/services/requests/{req['id']}/quotes",
        json={
            "provider_id": prov["id"],
            "provider_name": "Nallampalli Agri Harvesters",
            "amount_inr": 10500,
            "pricing_basis": "5 acres @ ₹2,100/acre",
            "available_date": "2026-12-20",
        },
    ).json()
    assert quote["request_status"] == "QUOTATION_RECEIVED"

    booked = client.post(f"/api/v1/services/requests/{req['id']}/accept-quote/{quote['id']}").json()
    assert booked["status"] == "SCHEDULED"

    done = client.patch(f"/api/v1/services/requests/{req['id']}/status", json={"status": "COMPLETED", "note": "Harvest finished"}).json()
    assert done["status"] == "COMPLETED"

    stats = client.get("/api/v1/services/analytics", headers={"X-Role": "MLA"}).json()
    assert stats["completed_requests"] >= 1

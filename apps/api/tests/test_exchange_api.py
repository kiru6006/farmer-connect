from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_tamil_voice_extraction_and_clarification() -> None:
    # Exact BRD Section 6 Tamil voice example
    r = client.post(
        "/api/v1/exchange/voice/extract",
        json={
            "transcript": "என்னிடம் ஆயிரம் கிலோ தக்காளி உள்ளது. தர்மபுரி மாவட்டம் காரிமங்கலத்தில் இருக்கிறது. ஓசூர் சந்தைக்கு கொண்டு செல்ல வாகனம் தேவை."
        },
    )
    assert r.status_code == 200
    ext = r.json()["extracted"]
    assert ext["post_type"] == "Need Transport"
    assert ext["produce"] == "Tomato"
    assert ext["quantity_kg"] == 1000.0
    assert ext["district"] == "Dharmapuri"
    assert ext["taluk"] == "Karimangalam"
    assert ext["destination"] == "Hosur"
    assert r.json()["requires_confirmation"] is True

    # Missing fields trigger clarification, never fabricated
    unclear = client.post("/api/v1/exchange/voice/extract", json={"transcript": "எனக்கு வாகனம் தேவை"}).json()
    assert unclear["needs_clarification"] is True
    assert "quantity" in unclear["missing_fields"]


def test_produce_partial_allocation_and_private_pickup_protection() -> None:
    p = client.post(
        "/api/v1/exchange/posts",
        json={
            "post_type": "I Have Produce",
            "owner_id": "F-1",
            "owner_name": "Murugan",
            "title": "Fresh Tomatoes",
            "summary": "Grade A harvest",
            "crop_or_item": "Tomato",
            "quantity": 500,
            "unit": "kg",
            "district": "Dharmapuri",
            "taluk_or_block": "Karimangalam",
            "village_approx": "Karimangalam",
            "exact_pickup_priv": "12.3011, 78.2044 Gate #2",
        },
    )
    assert p.status_code == 200
    feed = client.get("/api/v1/exchange/posts").json()
    assert all("exact_pickup_priv" not in item for item in feed)

    lot = client.post(
        "/api/v1/exchange/produce",
        json={
            "owner_name": "Murugan",
            "crop_name": "Tomato",
            "total_quantity": 1000,
            "unit": "kg",
            "district": "Dharmapuri",
            "taluk": "Karimangalam",
            "village_approx": "Karimangalam",
        },
    ).json()
    alloc = client.post(f"/api/v1/exchange/produce/{lot['id']}/allocate", json={"quantity": 350, "buyer_name": "Buyer A"}).json()
    assert alloc["remaining_quantity"] == 650


def test_shared_transport_overbooking_prevention_and_expert_verification() -> None:
    veh = client.post(
        "/api/v1/exchange/transport/offerings",
        json={
            "provider_name": "Kavi Agri Logistics",
            "vehicle_type": "Tempo 2T",
            "origin_district": "Dharmapuri",
            "destination_market": "Hosur",
            "total_capacity_kg": 1500,
            "est_cost_per_kg_inr": 2.0,
            "departure_date": "2026-12-22",
        },
    ).json()
    ok1 = client.post(
        "/api/v1/exchange/transport/allocations",
        json={"offering_id": veh["id"], "farmer_name": "Farmer 1", "crop_name": "Tomato", "weight_kg": 1000},
    )
    assert ok1.status_code == 200
    assert ok1.json()["est_share_inr"] == 2000.0
    assert ok1.json()["remaining_capacity_kg"] == 500.0

    # Overbooking prevented (409)
    over = client.post(
        "/api/v1/exchange/transport/allocations",
        json={"offering_id": veh["id"], "farmer_name": "Farmer 2", "crop_name": "Mango", "weight_kg": 800},
    )
    assert over.status_code == 409

    # Expert separate community vs professional verification + Q&A + follow-up
    exp = client.post(
        "/api/v1/exchange/experts",
        json={"full_name": "Dr. Kannan", "district": "Dharmapuri", "specialisations": ["Soil Science", "Horticulture"], "service_mode": "FREE"},
    ).json()
    assert exp["community_verified"] is True
    assert exp["professional_verified"] is False
    prof = client.patch(f"/api/v1/exchange/experts/{exp['id']}/verify-professional", headers={"X-Role": "BLOCK_MOD"}).json()
    assert prof["professional_verified"] is True

    q = client.post(
        "/api/v1/exchange/queries",
        json={"farmer_name": "Selvi", "district": "Dharmapuri", "crop_name": "Tomato", "question": "Yellowing leaves after rain"},
    ).json()
    r1 = client.post(f"/api/v1/exchange/queries/{q['id']}/responses", json={"author_name": "Dr. Kannan", "body": "Check drainage first."})
    r2 = client.post(f"/api/v1/exchange/queries/{q['id']}/responses", json={"author_name": "Selvi", "body": "Follow-up: soil is clay.", "is_followup": True})
    assert r1.status_code == 200
    assert r2.status_code == 200


def test_demo_analytics_and_dual_locations() -> None:
    rev = client.get("/api/v1/exchange/locations?hierarchy_type=REVENUE").json()
    lg = client.get("/api/v1/exchange/locations?hierarchy_type=LOCAL_GOVT").json()
    assert len(rev) >= 8
    assert len(lg) >= 2

    stats = client.get("/api/v1/exchange/analytics", headers={"X-Role": "MLA"}).json()
    assert stats["produce_listings"] >= 100
    assert stats["buyer_requirements"] >= 50
    assert stats["transport_offerings"] >= 30
    assert stats["agricultural_experts"] >= 50
    assert stats["seed_nursery_providers"] >= 30
    assert stats["farmer_queries"] >= 50
    assert stats["expert_responses"] >= 100

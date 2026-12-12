from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_legal_28_categories_and_demo_aggregates() -> None:
    cats = client.get("/api/v1/legal/categories").json()
    assert len(cats) == 28

    denied = client.get("/api/v1/legal/analytics", headers={"X-Role": "PUBLIC"})
    assert denied.status_code == 403

    agg = client.get("/api/v1/legal/analytics", headers={"X-Role": "MLA"}).json()
    assert agg["metrics"]["legal_assistance_requests"] >= 50
    assert agg["metrics"]["land_acquisition_matters"] >= 20
    assert agg["metrics"]["collective_cases"] >= 10
    assert agg["metrics"]["legal_aid_referrals"] >= 20
    assert agg["metrics"]["resolved_matters"] >= 15


def test_contributor_verification_and_student_restriction() -> None:
    # Law student cannot practise as advocate even after verification
    student = client.post(
        "/api/v1/legal/contributors",
        json={
            "full_name": "Anitha Law Student",
            "contributor_type": "law_student",
            "district": "Dharmapuri",
            "permitted_contribution": "Legal literacy and document checklist support",
            "agri_family_background": True,
        },
    ).json()
    v_stu = client.patch(f"/api/v1/legal/contributors/{student['id']}/verify", headers={"X-Role": "LEGAL_VERIFIER"}).json()
    assert v_stu["verification_status"] == "VERIFIED"
    assert v_stu["can_practise_as_advocate"] is False

    # Practising advocate with Bar enrolment reference verified
    adv = client.post(
        "/api/v1/legal/contributors",
        json={
            "full_name": "Adv. Selvam (Agri Family)",
            "contributor_type": "agri_family_advocate",
            "district": "Dharmapuri",
            "permitted_contribution": "Land acquisition legal representation",
            "agri_family_background": True,
            "bar_enrolment_ref": "DEMO-BAR-REF-01",
        },
    ).json()
    v_adv = client.patch(f"/api/v1/legal/contributors/{adv['id']}/verify", headers={"X-Role": "LEGAL_VERIFIER"}).json()
    assert v_adv["can_practise_as_advocate"] is True

    # Create farmer request in Tamil
    req = client.post(
        "/api/v1/legal/requests",
        json={
            "farmer_id": "FARMER-900",
            "farmer_name": "முருகன்",
            "district": "Dharmapuri",
            "taluk": "Pennagaram",
            "block": "Pennagaram",
            "village": "Perumbalai",
            "category_code": "NH_ACQ",
            "description": "தேசிய நெடுஞ்சாலை நிலம் கையகப்படுத்தல் இழப்பீடு ஆய்வு தேவை",
            "assistance_required": "Compensation enhancement review",
            "doc_sharing_consent": True,
        },
    ).json()

    # Confidentiality check: general admin / public / govt officer DENIED (403)
    assert client.get(f"/api/v1/legal/requests/{req['id']}", headers={"X-Role": "ADMIN", "X-Actor-Id": "ADM-1"}).status_code == 403
    assert client.get(f"/api/v1/legal/requests/{req['id']}", headers={"X-Role": "FARMER", "X-Actor-Id": "FARMER-900"}).status_code == 200

    # Student cannot be assigned as advocate
    assert client.post(
        f"/api/v1/legal/requests/{req['id']}/conflict-check",
        json={"advocate_id": student["id"], "no_conflict_confirmed": True},
    ).status_code == 403

    # Verified advocate cleared after conflict check
    cc = client.post(
        f"/api/v1/legal/requests/{req['id']}/conflict-check",
        json={"advocate_id": adv["id"], "no_conflict_confirmed": True, "note": "No conflict verified"},
    )
    assert cc.status_code == 200
    assert cc.json()["conflict_check_passed"] is True

    # Confidential document upload & permission check
    client.post(
        f"/api/v1/legal/requests/{req['id']}/documents",
        json={"file_name": "patta_copy.pdf", "doc_type": "PATTA", "uploaded_by": "FARMER-900", "consent_granted": True},
    )
    assert client.get(f"/api/v1/legal/requests/{req['id']}/documents", headers={"X-Role": "ADMIN", "X-Actor-Id": "ADM-1"}).status_code == 403
    docs = client.get(f"/api/v1/legal/requests/{req['id']}/documents", headers={"X-Role": "ADVOCATE_VERIFIED", "X-Actor-Id": adv["id"]}).json()
    assert len(docs) == 1

    # Advocate-only deadline verification & case closure
    assert client.post(
        f"/api/v1/legal/requests/{req['id']}/timeline",
        headers={"X-Role": "FARMER"},
        json={"event_type": "DEADLINE", "note": "Claim deadline", "verified_deadline": "2027-02-15"},
    ).status_code == 403
    assert client.post(
        f"/api/v1/legal/requests/{req['id']}/timeline",
        headers={"X-Role": "ADVOCATE_VERIFIED"},
        json={"event_type": "DEADLINE_VERIFIED", "note": "Arbitration deadline verified", "verified_deadline": "2027-02-15"},
    ).status_code == 200
    closed = client.patch(
        f"/api/v1/legal/requests/{req['id']}/close",
        json={"outcome_summary": "Enhanced award sanctioned", "compensation_received": 950000},
    )
    assert closed.status_code == 200
    assert closed.json()["status"] == "RESOLVED"


def test_compensation_decimal_calculator_registry_collective_and_legal_aid() -> None:
    calc = client.post(
        "/api/v1/legal/compensation-calculator",
        json={
            "enactment": "RFCTLARR_2013",
            "land_market_value_inr": "500000",
            "multiplication_factor": "1.25",
            "trees_and_assets_inr": "50000",
            "buildings_infra_inr": "25000",
            "solatium_percent": "100",
            "existing_award_inr": "900000",
        },
    ).json()
    # 500000 * 1.25 = 625000 + 75000 = 700000; 100% solatium = 700000 -> total 1400000; diff = 500000
    assert calc["gross_review_estimate_inr"] == "1400000.00"
    assert calc["potential_difference_for_legal_review_inr"] == "500000.00"
    assert calc["requires_advocate_verification"] is True

    # Versioned compensation registry never auto-publishes unverified rates
    ver = client.post(
        "/api/v1/legal/compensation-registry",
        json={
            "registry_code": "COMP-WILDLIFE-TN",
            "category_code": "WILDLIFE_DMG",
            "title_en": "Draft Wildlife Update",
            "title_ta": "வரைவு வனவிலங்கு நிவாரணம்",
            "policy_stage": "ANNOUNCEMENT",
            "official_go_ref": "Pending GO",
            "department": "TN Forest",
            "rate_summary_en": "Pending verification",
            "rate_summary_ta": "சரிபார்ப்பு நிலுவையில்",
            "effective_from": "2026-12-01",
            "source_url": "https://www.forests.tn.gov.in/",
        },
    ).json()
    assert ver["verified_status"] == "PENDING"
    assert ver["version_number"] >= 2

    # Collective join + NALSA 15100 referral
    matters = client.get("/api/v1/legal/collective-matters").json()
    joined = client.post(f"/api/v1/legal/collective-matters/{matters[0]['id']}/join").json()
    assert joined["individual_confidentiality_preserved"] is True

    ref = client.post(
        "/api/v1/legal/legal-aid-referrals",
        json={"authority_level": "DLSA", "district": "Dharmapuri", "eligibility_basis": "Small farmer / SC / Women"},
    ).json()
    assert ref["helpline"] == "15100"

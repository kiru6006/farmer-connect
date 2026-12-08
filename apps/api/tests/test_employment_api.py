from fastapi.testclient import TestClient
from sqlalchemy import delete

from src.main import app
from src.modules.employment_db import (
    ApplicationStatusHistoryModel,
    EmployerModel,
    EmploymentAuditModel,
    EmploymentReportModel,
    JobApplicationModel,
    JobPostingModel,
    JobSeekerModel,
    SessionLocal,
    WorkerGroupModel,
    WorkforceAllocationModel,
)

client = TestClient(app)


def setup_function() -> None:
    with SessionLocal() as db:
        for model in (
            ApplicationStatusHistoryModel,
            JobApplicationModel,
            JobPostingModel,
            EmployerModel,
            JobSeekerModel,
            WorkforceAllocationModel,
            WorkerGroupModel,
            EmploymentReportModel,
            EmploymentAuditModel,
        ):
            db.execute(delete(model))
        db.commit()


def test_master_data_contains_19_categories_and_5_dharmapuri_constituencies() -> None:
    cats = client.get("/api/v1/employment/categories").json()
    acs = client.get("/api/v1/employment/constituencies").json()
    assert len(cats) == 19
    assert [a["ac_code"] for a in acs] == ["057", "058", "059", "060", "061"]


def test_practical_skill_seeker_without_degree_or_cv_and_privacy_rbac() -> None:
    # JOB-AC02 & JOB-AC13: Worker without degree or CV registers cleanly
    r = client.post(
        "/api/v1/employment/seekers",
        json={
            "full_name": "Palanisamy M",
            "mobile": "9876543210",
            "constituency_code": "058",
            "panchayat": "Perumbalai",
            "village": "Perumbalai",
            "highest_qualification": None,
            "primary_skill": "HARVESTING",
            "secondary_skills": ["TRACTOR_DRIVING"],
            "experience_type": "EXPERIENCED",
            "experience_years": 6,
            "preferred_location": "Pennagaram",
            "employment_type": "daily_wage",
            "availability": "Immediate",
            "is_visible": True,
            "contact_consent": False,
        },
    )
    assert r.status_code == 200
    seeker_id = r.json()["id"]
    assert "mobile_private" not in r.json()

    # JOB-AC15: Unauthorised role blocked from searching candidates
    blocked = client.get("/api/v1/employment/seekers", headers={"X-Role": "FARMER"})
    assert blocked.status_code == 403

    # JOB-AC24: Hide profile removes seeker from employer discovery
    client.patch(f"/api/v1/employment/seekers/{seeker_id}", json={"is_visible": False})
    visible = client.get("/api/v1/employment/seekers", headers={"X-Role": "MLA"}).json()
    assert len(visible) == 0


def test_employer_verification_job_apply_matching_and_mla_analytics() -> None:
    emp = client.post(
        "/api/v1/employment/employers",
        json={
            "org_name": "Dharmapuri Agri Tech FPO",
            "org_type": "fpo",
            "contact_name": "Senthil",
            "contact_mobile": "9842100001",
            "constituency_code": "058",
        },
    ).json()
    assert emp["verification_status"] == "PENDING"

    # Admin verifies employer
    v = client.patch(f"/api/v1/employment/employers/{emp['id']}/verify", headers={"X-Role": "BLOCK_MOD"})
    assert v.status_code == 200
    assert v.json()["verification_status"] == "VERIFIED"

    # Verified employer posts published job
    job = client.post(
        "/api/v1/employment/jobs",
        json={
            "employer_id": emp["id"],
            "category_code": "AGRICULTURE",
            "designation": "Drip Irrigation Technician",
            "required_qualification": "ITI",
            "primary_skill": "DRIP_INSTALL",
            "vacancies_count": 5,
            "salary_min_inr": 15000,
            "salary_max_inr": 22000,
            "work_location": "Pennagaram",
            "location_scope": "DISTRICT",
            "constituency_code": "058",
            "employment_type": "full_time",
            "application_deadline": "2027-01-31",
            "description": "Install and maintain drip irrigation systems for mango farms.",
        },
    ).json()
    assert job["moderation_status"] == "PUBLISHED"

    # Candidate registers, matches, applies, and moves to JOINED
    seeker = client.post(
        "/api/v1/employment/seekers",
        json={
            "full_name": "Karthik R",
            "mobile": "9842100002",
            "constituency_code": "058",
            "panchayat": "Pennagaram",
            "village": "Pennagaram",
            "highest_qualification": "ITI",
            "primary_skill": "DRIP_INSTALL",
            "experience_type": "EXPERIENCED",
            "experience_years": 2,
            "preferred_location": "Pennagaram",
            "employment_type": "full_time",
            "availability": "Immediate",
            "contact_consent": True,
        },
    ).json()

    matches = client.get(f"/api/v1/employment/matches?seeker_id={seeker['id']}").json()
    assert matches[0]["score"] == 100

    app_rec = client.post(f"/api/v1/employment/jobs/{job['id']}/apply", json={"seeker_id": seeker["id"]}).json()
    assert app_rec["status"] == "SUBMITTED"

    for next_st in ("SHORTLISTED", "INTERVIEW", "OFFERED", "JOINED"):
        u = client.patch(f"/api/v1/employment/applications/{app_rec['id']}", json={"status": next_st})
        assert u.status_code == 200

    # MLA analytics RBAC + constituency accuracy
    denied = client.get("/api/v1/employment/analytics", headers={"X-Role": "FARMER"})
    assert denied.status_code == 403

    stats = client.get("/api/v1/employment/analytics?constituency_code=058", headers={"X-Role": "MLA"}).json()
    assert stats["kpis"]["job_seekers"] == 1
    assert stats["kpis"]["vacancies"] == 5
    assert stats["kpis"]["confirmed_placements"] == 1


def test_worker_group_capacity_allocation_overflow_and_cancel() -> None:
    # JOB-AC04..08 & AC22
    grp = client.post(
        "/api/v1/employment/worker-groups",
        json={
            "group_name": "Perumbalai Harvest Collective",
            "coordinator_name": "Murugan",
            "constituency_code": "058",
            "primary_skill": "HARVESTING",
            "total_workers": 25,
            "daily_wage_inr": 700,
        },
    ).json()
    a1 = client.post(
        "/api/v1/employment/allocations",
        json={"worker_group_id": grp["id"], "requested_by": "Farmer A", "allocated_workers": 20, "work_date": "2026-12-20"},
    )
    assert a1.status_code == 200
    assert a1.json()["remaining_capacity"] == 5

    # Overflow rejected
    overflow = client.post(
        "/api/v1/employment/allocations",
        json={"worker_group_id": grp["id"], "requested_by": "Farmer B", "allocated_workers": 10, "work_date": "2026-12-20"},
    )
    assert overflow.status_code == 409

    # Cancel releases capacity
    cancel = client.post(f"/api/v1/employment/allocations/{a1.json()['id']}/cancel")
    assert cancel.status_code == 200
    assert cancel.json()["remaining_capacity"] == 25

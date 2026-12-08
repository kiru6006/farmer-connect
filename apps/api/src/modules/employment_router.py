from __future__ import annotations

import json
from datetime import date, datetime, timezone
from typing import Any, Generator

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from src.modules.employment_db import (
    ApplicationStatusHistoryModel,
    ConstituencyMasterModel,
    DesignationMasterModel,
    EmployerModel,
    EmploymentAuditModel,
    EmploymentCategoryModel,
    EmploymentReportModel,
    JobApplicationModel,
    JobPostingModel,
    JobSeekerModel,
    QualificationMasterModel,
    SessionLocal,
    SkillMasterModel,
    WorkerGroupModel,
    WorkforceAllocationModel,
    init_employment_db,
    parse_json_list,
)

init_employment_db()

router = APIRouter(prefix="/api/v1/employment", tags=["employment-connect-v3.1"])

ALLOWED_CV_MIMES = {
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}
VALID_APP_STATUSES = {"SUBMITTED", "SHORTLISTED", "INTERVIEW", "OFFERED", "JOINED", "WITHDRAWN"}


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def _audit(db: Session, actor_role: str, actor_id: str, action: str, entity_type: str, entity_id: str, detail: str = "") -> None:
    db.add(
        EmploymentAuditModel(
            actor_role=actor_role,
            actor_id=actor_id,
            action=action,
            entity_type=entity_type,
            entity_id=entity_id,
            detail=detail,
        )
    )


class SeekerCreate(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=150)
    mobile: str = Field(..., min_length=10, max_length=15)
    district: str = "Dharmapuri"
    constituency_code: str = Field(..., pattern="^(057|058|059|060|061)$")
    panchayat: str = Field(..., min_length=2)
    village: str = Field(..., min_length=2)
    highest_qualification: str | None = None  # Optional for practical-skills-only workers
    specialisation: str | None = None
    primary_skill: str = Field(..., min_length=2)
    secondary_skills: list[str] = Field(default_factory=list)
    experience_type: str = Field(pattern="^(FRESHER|EXPERIENCED)$")
    experience_years: int = Field(ge=0, le=60, default=0)
    current_designation: str | None = None
    expected_designation: str | None = None
    current_salary_inr: float | None = Field(default=None, ge=0)
    expected_salary_inr: float | None = Field(default=None, ge=0)
    preferred_location: str = Field(..., min_length=2)
    employment_type: str = "full_time"
    availability: str = "Immediate"
    notice_period_days: int = Field(ge=0, le=180, default=0)
    cv_file_name: str | None = None
    cv_mime_type: str | None = None
    is_visible: bool = True
    contact_consent: bool = False
    age_confirmed_18_plus: bool = True


class SeekerVisibilityPatch(BaseModel):
    is_visible: bool | None = None
    contact_consent: bool | None = None
    availability: str | None = None


class EmployerCreate(BaseModel):
    org_name: str = Field(..., min_length=2, max_length=200)
    org_type: str = "business"
    contact_name: str = Field(..., min_length=2)
    contact_mobile: str = Field(..., min_length=10, max_length=15)
    contact_email: str | None = None
    constituency_code: str = Field(..., pattern="^(057|058|059|060|061)$")


class JobPostingCreate(BaseModel):
    employer_id: str
    category_code: str
    designation: str = Field(..., min_length=2)
    required_qualification: str | None = None
    specialisation: str | None = None
    primary_skill: str = Field(..., min_length=2)
    secondary_skills: list[str] = Field(default_factory=list)
    required_exp_years: int = Field(ge=0, default=0)
    vacancies_count: int = Field(gt=0, default=1)
    salary_min_inr: float | None = Field(default=None, ge=0)
    salary_max_inr: float | None = Field(default=None, ge=0)
    salary_period: str = "monthly"
    work_location: str = Field(..., min_length=2)
    location_scope: str = Field(default="DISTRICT", pattern="^(LOCAL|DISTRICT|INTERSTATE|REMOTE)$")
    constituency_code: str = Field(..., pattern="^(057|058|059|060|061)$")
    employment_type: str = "full_time"
    application_deadline: str
    description: str = Field(..., min_length=5)


class ApplicationCreate(BaseModel):
    seeker_id: str
    note: str = ""


class ApplicationStatusPatch(BaseModel):
    status: str
    note: str = ""


class WorkerGroupCreate(BaseModel):
    group_name: str = Field(..., min_length=2)
    coordinator_name: str = Field(..., min_length=2)
    constituency_code: str = Field(..., pattern="^(057|058|059|060|061)$")
    primary_skill: str
    total_workers: int = Field(gt=0)
    daily_wage_inr: float | None = None


class AllocationCreate(BaseModel):
    worker_group_id: str
    requested_by: str
    allocated_workers: int = Field(gt=0)
    work_date: str


class ReportCreate(BaseModel):
    target_type: str = Field(pattern="^(JOB|EMPLOYER)$")
    target_id: str
    reported_by: str
    reason: str = Field(..., min_length=5)


def _serialize_seeker(s: JobSeekerModel, include_private_contact: bool = False) -> dict[str, Any]:
    out = {
        "id": s.id,
        "full_name": s.full_name,
        "mobile_masked": s.mobile_masked,
        "district": s.district,
        "constituency_code": s.constituency_code,
        "panchayat": s.panchayat,
        "village": s.village,
        "highest_qualification": s.highest_qualification,
        "specialisation": s.specialisation,
        "primary_skill": s.primary_skill,
        "secondary_skills": parse_json_list(s.secondary_skills_json),
        "experience_type": s.experience_type,
        "experience_years": s.experience_years,
        "current_designation": s.current_designation,
        "expected_designation": s.expected_designation,
        "expected_salary_inr": s.expected_salary_inr,
        "preferred_location": s.preferred_location,
        "employment_type": s.employment_type,
        "availability": s.availability,
        "notice_period_days": s.notice_period_days,
        "has_cv": bool(s.cv_file_name),
        "is_visible": s.is_visible,
        "contact_consent": s.contact_consent,
    }
    # Privacy guardrail: expose mobile & CV metadata ONLY when authorized + consented
    if include_private_contact and s.contact_consent:
        out["mobile_private"] = s.mobile_private
        out["cv_file_name"] = s.cv_file_name
    return out


# --- Master Data Endpoints ---
@router.get("/categories")
def get_categories(db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(EmploymentCategoryModel).where(EmploymentCategoryModel.is_active.is_(True))).all()
    return [{"code": r.code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


@router.get("/qualifications")
def get_qualifications(db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(QualificationMasterModel).order_by(QualificationMasterModel.level_order)).all()
    return [{"code": r.code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


@router.get("/designations")
def get_designations(category_code: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    stmt = select(DesignationMasterModel)
    if category_code:
        stmt = stmt.where(DesignationMasterModel.category_code == category_code)
    rows = db.scalars(stmt).all()
    return [{"code": r.code, "category_code": r.category_code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


@router.get("/skills")
def get_skills(category_code: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    stmt = select(SkillMasterModel)
    if category_code:
        stmt = stmt.where(SkillMasterModel.category_code == category_code)
    rows = db.scalars(stmt).all()
    return [{"code": r.code, "category_code": r.category_code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


@router.get("/constituencies")
def get_constituencies(db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(ConstituencyMasterModel).order_by(ConstituencyMasterModel.ac_code)).all()
    return [{"ac_code": r.ac_code, "district_code": r.district_code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


# --- Job Seekers CRUD ---
@router.post("/seekers")
def register_seeker(payload: SeekerCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    if not payload.age_confirmed_18_plus:
        raise HTTPException(status_code=400, detail={"code": "EMP_AGE_REQUIRED", "message_en": "Child labour prohibited: candidate must be 18+."})
    if payload.cv_mime_type and payload.cv_mime_type not in ALLOWED_CV_MIMES:
        raise HTTPException(status_code=400, detail={"code": "EMP_CV_FORMAT", "message_en": "Only PDF or DOCX CVs are allowed."})

    seeker = JobSeekerModel(
        full_name=payload.full_name,
        mobile_private=payload.mobile,
        mobile_masked=f"******{payload.mobile[-4:]}",
        district=payload.district,
        constituency_code=payload.constituency_code,
        panchayat=payload.panchayat,
        village=payload.village,
        highest_qualification=payload.highest_qualification,
        specialisation=payload.specialisation,
        primary_skill=payload.primary_skill,
        secondary_skills_json=json.dumps(payload.secondary_skills),
        experience_type=payload.experience_type,
        experience_years=payload.experience_years,
        current_designation=payload.current_designation,
        expected_designation=payload.expected_designation,
        current_salary_inr=payload.current_salary_inr,
        expected_salary_inr=payload.expected_salary_inr,
        preferred_location=payload.preferred_location,
        employment_type=payload.employment_type,
        availability=payload.availability,
        notice_period_days=payload.notice_period_days,
        cv_file_name=payload.cv_file_name,
        cv_mime_type=payload.cv_mime_type,
        is_visible=payload.is_visible,
        contact_consent=payload.contact_consent,
        age_confirmed_18_plus=payload.age_confirmed_18_plus,
    )
    db.add(seeker)
    db.flush()
    _audit(db, "JOB_SEEKER", seeker.id, "SEEKER_REGISTERED", "JOB_SEEKER", seeker.id)
    db.commit()
    return _serialize_seeker(seeker, include_private_contact=False)


@router.get("/seekers")
def search_seekers(
    constituency_code: str | None = None,
    skill: str | None = None,
    qualification: str | None = None,
    x_role: str = Header(default="FARMER", alias="X-Role"),
    x_employer_id: str | None = Header(default=None, alias="X-Employer-Id"),
    db: Session = Depends(get_db),
) -> list[dict[str, Any]]:
    # RBAC: Only verified employers, MLA, or moderators/admins may search consented candidate profiles
    allowed_roles = {"EMPLOYER_VERIFIED", "MLA", "BLOCK_MOD", "ADMIN"}
    if x_role not in allowed_roles:
        raise HTTPException(
            status_code=403,
            detail={"code": "EMP_RBAC_FORBIDDEN", "message_en": "Only verified employers or authorised roles can search candidate profiles."},
        )
    if x_role == "EMPLOYER_VERIFIED" and x_employer_id:
        emp = db.get(EmployerModel, x_employer_id)
        if not emp or emp.verification_status != "VERIFIED":
            raise HTTPException(status_code=403, detail={"code": "EMP_NOT_VERIFIED", "message_en": "Employer account must be verified first."})

    stmt = select(JobSeekerModel).where(JobSeekerModel.is_visible.is_(True))
    if constituency_code and constituency_code != "ALL":
        stmt = stmt.where(JobSeekerModel.constituency_code == constituency_code)
    rows = db.scalars(stmt).all()
    if skill:
        q = skill.lower()
        rows = [
            r
            for r in rows
            if q in r.primary_skill.lower() or any(q in s.lower() for s in parse_json_list(r.secondary_skills_json))
        ]
    if qualification:
        rows = [r for r in rows if r.highest_qualification == qualification]
    return [_serialize_seeker(r, include_private_contact=(x_role == "EMPLOYER_VERIFIED")) for r in rows]


@router.patch("/seekers/{seeker_id}")
def update_seeker_visibility(seeker_id: str, payload: SeekerVisibilityPatch, db: Session = Depends(get_db)) -> dict[str, Any]:
    seeker = db.get(JobSeekerModel, seeker_id)
    if not seeker:
        raise HTTPException(status_code=404, detail={"code": "EMP_SEEKER_NOT_FOUND", "message_en": "Seeker not found."})
    if payload.is_visible is not None:
        seeker.is_visible = payload.is_visible
    if payload.contact_consent is not None:
        seeker.contact_consent = payload.contact_consent
    if payload.availability is not None:
        seeker.availability = payload.availability
    _audit(db, "JOB_SEEKER", seeker_id, "SEEKER_PRIVACY_UPDATED", "JOB_SEEKER", seeker_id)
    db.commit()
    return _serialize_seeker(seeker, include_private_contact=False)


# --- Employers & Job Postings ---
@router.post("/employers")
def register_employer(payload: EmployerCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    emp = EmployerModel(
        org_name=payload.org_name,
        org_type=payload.org_type,
        contact_name=payload.contact_name,
        contact_mobile_private=payload.contact_mobile,
        contact_email=payload.contact_email,
        constituency_code=payload.constituency_code,
        verification_status="PENDING",
    )
    db.add(emp)
    db.flush()
    _audit(db, "EMPLOYER", emp.id, "EMPLOYER_REGISTERED", "EMPLOYER", emp.id, payload.org_name)
    db.commit()
    return {
        "id": emp.id,
        "org_name": emp.org_name,
        "org_type": emp.org_type,
        "constituency_code": emp.constituency_code,
        "verification_status": emp.verification_status,
    }


@router.get("/employers")
def list_employers(constituency_code: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    stmt = select(EmployerModel)
    if constituency_code and constituency_code != "ALL":
        stmt = stmt.where(EmployerModel.constituency_code == constituency_code)
    rows = db.scalars(stmt).all()
    return [
        {
            "id": e.id,
            "org_name": e.org_name,
            "org_type": e.org_type,
            "contact_name": e.contact_name,
            "constituency_code": e.constituency_code,
            "verification_status": e.verification_status,
        }
        for e in rows
    ]


@router.patch("/employers/{employer_id}/verify")
def verify_employer(
    employer_id: str,
    status: str = "VERIFIED",
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "EMP_ADMIN_ONLY", "message_en": "Moderator or Admin role required."})
    emp = db.get(EmployerModel, employer_id)
    if not emp:
        raise HTTPException(status_code=404, detail={"code": "EMP_ORG_NOT_FOUND", "message_en": "Employer not found."})
    emp.verification_status = status
    emp.verified_by = x_role
    _audit(db, x_role, x_role, f"EMPLOYER_{status}", "EMPLOYER", employer_id)
    db.commit()
    return {"id": emp.id, "org_name": emp.org_name, "verification_status": emp.verification_status}


@router.post("/jobs")
def create_job_posting(payload: JobPostingCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    emp = db.get(EmployerModel, payload.employer_id)
    if not emp:
        raise HTTPException(status_code=404, detail={"code": "EMP_ORG_NOT_FOUND", "message_en": "Employer not found."})
    # Verified employers publish immediately; unverified employers enter moderation queue
    mod_status = "PUBLISHED" if emp.verification_status == "VERIFIED" else "PENDING"
    job = JobPostingModel(
        employer_id=payload.employer_id,
        category_code=payload.category_code,
        designation=payload.designation,
        required_qualification=payload.required_qualification,
        specialisation=payload.specialisation,
        primary_skill=payload.primary_skill,
        secondary_skills_json=json.dumps(payload.secondary_skills),
        required_exp_years=payload.required_exp_years,
        vacancies_count=payload.vacancies_count,
        salary_min_inr=payload.salary_min_inr,
        salary_max_inr=payload.salary_max_inr,
        salary_period=payload.salary_period,
        work_location=payload.work_location,
        location_scope=payload.location_scope,
        constituency_code=payload.constituency_code,
        employment_type=payload.employment_type,
        application_deadline=payload.application_deadline,
        description=payload.description,
        moderation_status=mod_status,
    )
    db.add(job)
    db.flush()
    _audit(db, "EMPLOYER", payload.employer_id, "JOB_POSTED", "JOB", job.id, mod_status)
    db.commit()
    return {
        "id": job.id,
        "employer_id": job.employer_id,
        "org_name": emp.org_name,
        "category_code": job.category_code,
        "designation": job.designation,
        "vacancies_count": job.vacancies_count,
        "location_scope": job.location_scope,
        "constituency_code": job.constituency_code,
        "application_deadline": job.application_deadline,
        "moderation_status": job.moderation_status,
    }


@router.get("/jobs")
def search_jobs(
    category_code: str | None = None,
    qualification: str | None = None,
    skill: str | None = None,
    designation: str | None = None,
    constituency_code: str | None = None,
    location_scope: str | None = None,
    include_pending: bool = False,
    db: Session = Depends(get_db),
) -> list[dict[str, Any]]:
    today = date.today().isoformat()
    stmt = select(JobPostingModel)
    if not include_pending:
        stmt = stmt.where(JobPostingModel.moderation_status == "PUBLISHED")
    if category_code:
        stmt = stmt.where(JobPostingModel.category_code == category_code)
    if constituency_code and constituency_code != "ALL":
        stmt = stmt.where(JobPostingModel.constituency_code == constituency_code)
    if location_scope:
        stmt = stmt.where(JobPostingModel.location_scope == location_scope)

    rows = db.scalars(stmt).all()
    results = []
    for j in rows:
        # Remove expired jobs from active search (JOB-AC17)
        if not include_pending and j.application_deadline < today:
            continue
        if qualification and j.required_qualification and j.required_qualification != qualification:
            continue
        if skill:
            q = skill.lower()
            sec = parse_json_list(j.secondary_skills_json)
            if q not in j.primary_skill.lower() and not any(q in s.lower() for s in sec):
                continue
        if designation and designation.lower() not in j.designation.lower():
            continue
        emp = db.get(EmployerModel, j.employer_id)
        results.append(
            {
                "id": j.id,
                "employer_id": j.employer_id,
                "org_name": emp.org_name if emp else "Unknown",
                "employer_verified": bool(emp and emp.verification_status == "VERIFIED"),
                "category_code": j.category_code,
                "designation": j.designation,
                "required_qualification": j.required_qualification,
                "primary_skill": j.primary_skill,
                "secondary_skills": parse_json_list(j.secondary_skills_json),
                "required_exp_years": j.required_exp_years,
                "vacancies_count": j.vacancies_count,
                "salary_min_inr": j.salary_min_inr,
                "salary_max_inr": j.salary_max_inr,
                "salary_period": j.salary_period,
                "work_location": j.work_location,
                "location_scope": j.location_scope,
                "constituency_code": j.constituency_code,
                "employment_type": j.employment_type,
                "application_deadline": j.application_deadline,
                "description": j.description,
                "moderation_status": j.moderation_status,
            }
        )
    return results


@router.patch("/jobs/{job_id}/moderate")
def moderate_job(
    job_id: str,
    status: str = "PUBLISHED",
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "EMP_ADMIN_ONLY", "message_en": "Moderator role required."})
    job = db.get(JobPostingModel, job_id)
    if not job:
        raise HTTPException(status_code=404, detail={"code": "EMP_JOB_NOT_FOUND", "message_en": "Job not found."})
    job.moderation_status = status
    _audit(db, x_role, x_role, f"JOB_MODERATED_{status}", "JOB", job_id)
    db.commit()
    return {"id": job.id, "moderation_status": job.moderation_status}


# --- Applications & Deterministic Rule-Based Matching (Zero AI Auto-Rejection) ---
@router.post("/jobs/{job_id}/apply")
def apply_to_job(job_id: str, payload: ApplicationCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    job = db.get(JobPostingModel, job_id)
    seeker = db.get(JobSeekerModel, payload.seeker_id)
    if not job or not seeker:
        raise HTTPException(status_code=404, detail={"code": "EMP_NOT_FOUND", "message_en": "Job or seeker not found."})
    existing = db.scalar(
        select(JobApplicationModel).where(
            JobApplicationModel.job_id == job_id,
            JobApplicationModel.seeker_id == payload.seeker_id,
        )
    )
    if existing:
        return {"id": existing.id, "status": existing.status, "duplicate": True}

    app_rec = JobApplicationModel(job_id=job_id, seeker_id=payload.seeker_id, status="SUBMITTED", note=payload.note)
    db.add(app_rec)
    db.flush()
    db.add(
        ApplicationStatusHistoryModel(
            application_id=app_rec.id,
            from_status=None,
            to_status="SUBMITTED",
            actor_role="JOB_SEEKER",
            note=payload.note,
        )
    )
    db.commit()
    return {"id": app_rec.id, "job_id": job_id, "seeker_id": payload.seeker_id, "status": app_rec.status}


@router.get("/applications")
def list_applications(seeker_id: str | None = None, job_id: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    stmt = select(JobApplicationModel)
    if seeker_id:
        stmt = stmt.where(JobApplicationModel.seeker_id == seeker_id)
    if job_id:
        stmt = stmt.where(JobApplicationModel.job_id == job_id)
    rows = db.scalars(stmt).all()
    return [
        {"id": a.id, "job_id": a.job_id, "seeker_id": a.seeker_id, "status": a.status, "note": a.note}
        for a in rows
    ]


@router.patch("/applications/{app_id}")
def update_application_status(
    app_id: str,
    payload: ApplicationStatusPatch,
    x_role: str = Header(default="EMPLOYER_VERIFIED", alias="X-Role"),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    if payload.status not in VALID_APP_STATUSES:
        raise HTTPException(status_code=400, detail={"code": "EMP_INVALID_STATUS", "message_en": "Invalid application status."})
    app_rec = db.get(JobApplicationModel, app_id)
    if not app_rec:
        raise HTTPException(status_code=404, detail={"code": "EMP_APP_NOT_FOUND", "message_en": "Application not found."})
    prev = app_rec.status
    app_rec.status = payload.status
    app_rec.updated_at = datetime.now(timezone.utc)
    db.add(
        ApplicationStatusHistoryModel(
            application_id=app_rec.id,
            from_status=prev,
            to_status=payload.status,
            actor_role=x_role,
            note=payload.note,
        )
    )
    _audit(db, x_role, x_role, f"APPLICATION_{payload.status}", "APPLICATION", app_id, payload.note)
    db.commit()
    return {"id": app_rec.id, "from_status": prev, "status": app_rec.status}


@router.get("/matches")
def rule_based_matches(seeker_id: str, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    seeker = db.get(JobSeekerModel, seeker_id)
    if not seeker:
        raise HTTPException(status_code=404, detail={"code": "EMP_SEEKER_NOT_FOUND", "message_en": "Seeker not found."})
    seeker_skills = {seeker.primary_skill.lower(), *(s.lower() for s in parse_json_list(seeker.secondary_skills_json))}
    jobs = db.scalars(select(JobPostingModel).where(JobPostingModel.moderation_status == "PUBLISHED")).all()

    scored = []
    for j in jobs:
        score = 0
        reasons: list[str] = []
        if j.primary_skill.lower() in seeker_skills:
            score += 40
            reasons.append("Primary skill match")
        if j.constituency_code == seeker.constituency_code or j.location_scope == "REMOTE":
            score += 25
            reasons.append("Constituency / Remote match")
        if not j.required_qualification or j.required_qualification == seeker.highest_qualification:
            score += 20
            reasons.append("Qualification match")
        if seeker.experience_years >= j.required_exp_years:
            score += 15
            reasons.append("Experience match")
        # Never auto-reject candidates: return scored list with transparent reasons
        scored.append({"job_id": j.id, "designation": j.designation, "score": score, "reasons": reasons})
    scored.sort(key=lambda x: x["score"], reverse=True)
    return scored


# --- Worker Groups & Transactional Capacity Allocation (JOB-AC04..08, AC22) ---
@router.post("/worker-groups")
def create_worker_group(payload: WorkerGroupCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    grp = WorkerGroupModel(
        group_name=payload.group_name,
        coordinator_name=payload.coordinator_name,
        constituency_code=payload.constituency_code,
        primary_skill=payload.primary_skill,
        total_workers=payload.total_workers,
        available_workers=payload.total_workers,
        daily_wage_inr=payload.daily_wage_inr,
    )
    db.add(grp)
    db.commit()
    return {
        "id": grp.id,
        "group_name": grp.group_name,
        "total_workers": grp.total_workers,
        "available_workers": grp.available_workers,
    }


@router.get("/worker-groups")
def list_worker_groups(constituency_code: str | None = None, db: Session = Depends(get_db)) -> list[dict[str, Any]]:
    stmt = select(WorkerGroupModel)
    if constituency_code and constituency_code != "ALL":
        stmt = stmt.where(WorkerGroupModel.constituency_code == constituency_code)
    rows = db.scalars(stmt).all()
    return [
        {
            "id": g.id,
            "group_name": g.group_name,
            "coordinator_name": g.coordinator_name,
            "constituency_code": g.constituency_code,
            "primary_skill": g.primary_skill,
            "total_workers": g.total_workers,
            "available_workers": g.available_workers,
            "daily_wage_inr": g.daily_wage_inr,
        }
        for g in rows
    ]


@router.post("/allocations")
def allocate_workforce(payload: AllocationCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    grp = db.get(WorkerGroupModel, payload.worker_group_id)
    if not grp:
        raise HTTPException(status_code=404, detail={"code": "EMP_GROUP_NOT_FOUND", "message_en": "Worker group not found."})
    if payload.allocated_workers > grp.available_workers:
        raise HTTPException(
            status_code=409,
            detail={
                "code": "EMP_CAPACITY_EXCEEDED",
                "message_en": f"Cannot allocate {payload.allocated_workers}; only {grp.available_workers} available.",
            },
        )
    grp.available_workers -= payload.allocated_workers
    alloc = WorkforceAllocationModel(
        worker_group_id=grp.id,
        requested_by=payload.requested_by,
        allocated_workers=payload.allocated_workers,
        work_date=payload.work_date,
        status="CONFIRMED",
    )
    db.add(alloc)
    db.commit()
    return {"id": alloc.id, "status": alloc.status, "remaining_capacity": grp.available_workers}


@router.post("/allocations/{alloc_id}/cancel")
def cancel_allocation(alloc_id: str, db: Session = Depends(get_db)) -> dict[str, Any]:
    alloc = db.get(WorkforceAllocationModel, alloc_id)
    if not alloc or alloc.status == "CANCELLED":
        raise HTTPException(status_code=404, detail={"code": "EMP_ALLOC_NOT_FOUND", "message_en": "Active allocation not found."})
    grp = db.get(WorkerGroupModel, alloc.worker_group_id)
    alloc.status = "CANCELLED"
    if grp:
        grp.available_workers = min(grp.total_workers, grp.available_workers + alloc.allocated_workers)
    db.commit()
    return {"id": alloc.id, "status": "CANCELLED", "remaining_capacity": grp.available_workers if grp else 0}


# --- Fraud Reporting & Moderation ---
@router.post("/reports")
def report_fraudulent_listing(payload: ReportCreate, db: Session = Depends(get_db)) -> dict[str, Any]:
    rep = EmploymentReportModel(
        target_type=payload.target_type,
        target_id=payload.target_id,
        reported_by=payload.reported_by,
        reason=payload.reason,
        status="OPEN",
    )
    db.add(rep)
    db.flush()
    _audit(db, "CITIZEN", payload.reported_by, "FRAUD_REPORT_CREATED", payload.target_type, payload.target_id, payload.reason)
    db.commit()
    return {"id": rep.id, "status": rep.status}


# --- MLA Employment Intelligence Analytics (RBAC-Protected, Constituency-Scoped) ---
@router.get("/analytics")
def employment_analytics(
    constituency_code: str = "ALL",
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_db),
) -> dict[str, Any]:
    if x_role not in {"MLA", "ADMIN", "BLOCK_MOD"}:
        raise HTTPException(status_code=403, detail={"code": "EMP_ANALYTICS_FORBIDDEN", "message_en": "Authorised MLA/Admin role required."})

    seekers = db.scalars(select(JobSeekerModel)).all()
    employers = db.scalars(select(EmployerModel)).all()
    jobs = db.scalars(select(JobPostingModel)).all()
    apps = db.scalars(select(JobApplicationModel)).all()

    if constituency_code != "ALL":
        seekers = [s for s in seekers if s.constituency_code == constituency_code]
        employers = [e for e in employers if e.constituency_code == constituency_code]
        jobs = [j for j in jobs if j.constituency_code == constituency_code]
        job_ids = {j.id for j in jobs}
        apps = [a for a in apps if a.job_id in job_ids]

    by_category: dict[str, int] = {}
    for j in jobs:
        by_category[j.category_code] = by_category.get(j.category_code, 0) + j.vacancies_count

    by_constituency: dict[str, int] = {"057": 0, "058": 0, "059": 0, "060": 0, "061": 0}
    for s in seekers:
        if s.constituency_code in by_constituency:
            by_constituency[s.constituency_code] += 1

    return {
        "constituency_scope": constituency_code,
        "kpis": {
            "job_seekers": len(seekers),
            "employers": len(employers),
            "verified_employers": sum(1 for e in employers if e.verification_status == "VERIFIED"),
            "vacancies": sum(j.vacancies_count for j in jobs),
            "applications": len(apps),
            "interviews": sum(1 for a in apps if a.status == "INTERVIEW"),
            "offers": sum(1 for a in apps if a.status == "OFFERED"),
            "confirmed_placements": sum(1 for a in apps if a.status == "JOINED"),
        },
        "vacancies_by_category": by_category,
        "seekers_by_constituency": by_constituency,
    }

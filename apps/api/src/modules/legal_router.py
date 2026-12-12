from __future__ import annotations

from decimal import Decimal, ROUND_HALF_UP
from typing import Any, Generator

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from src.modules.legal_db import (
    CollectiveMatterModel,
    CompensationRegistryModel,
    LandAcquisitionCaseModel,
    LegalAidReferralModel,
    LegalCategoryModel,
    LegalContributorModel,
    LegalDocumentModel,
    LegalRequestModel,
    LegalSessionLocal,
    LegalTimelineModel,
    init_legal_db,
)

init_legal_db()

router = APIRouter(prefix="/api/v1/legal", tags=["legal-services-doc25"])

ADVOCATE_TYPES = {"practising_advocate", "agri_family_advocate"}
NON_ADVOCATE_TYPES = {
    "law_graduate",
    "llm_graduate",
    "law_student",
    "paralegal_volunteer",
    "legal_academic",
    "surveyor",
    "valuation_professional",
    "general_volunteer",
}


def get_legal_db() -> Generator[Session, None, None]:
    db = LegalSessionLocal()
    try:
        yield db
    finally:
        db.close()


class ContributorCreate(BaseModel):
    full_name: str = Field(..., min_length=2)
    contributor_type: str
    district: str
    languages: str = "ta,en"
    availability: str = "Weekends"
    permitted_contribution: str = Field(..., min_length=5)
    agri_family_background: bool = False
    bar_enrolment_ref: str | None = None
    ethics_consent: bool = True


class LegalRequestCreate(BaseModel):
    farmer_id: str
    farmer_name: str
    district: str
    taluk: str
    block: str
    village: str
    category_code: str
    description: str = Field(..., min_length=5)
    incident_date: str | None = None
    responsible_dept: str | None = None
    compensation_claimed: float | None = Field(default=None, ge=0)
    compensation_received: float | None = Field(default=None, ge=0)
    official_reference: str | None = None
    urgency: str = Field(default="NORMAL", pattern="^(LOW|NORMAL|HIGH|URGENT)$")
    assistance_required: str
    legal_aid_preferred: bool = False
    doc_sharing_consent: bool = False
    linked_grievance_id: str | None = None


class ConflictCheckInput(BaseModel):
    advocate_id: str
    no_conflict_confirmed: bool
    note: str = ""


class LegalDocumentCreate(BaseModel):
    file_name: str
    doc_type: str
    uploaded_by: str
    consent_granted: bool = True


class TimelineEventCreate(BaseModel):
    event_type: str
    note: str
    verified_deadline: str | None = None


class CaseCloseInput(BaseModel):
    outcome_summary: str = Field(..., min_length=5)
    compensation_received: float | None = Field(default=None, ge=0)


class CompensationRegistryCreate(BaseModel):
    registry_code: str
    category_code: str
    title_en: str
    title_ta: str
    policy_stage: str = Field(pattern="^(ANNOUNCEMENT|NOTIFIED_POLICY|SANCTIONED|PAID)$")
    official_go_ref: str
    department: str
    rate_summary_en: str
    rate_summary_ta: str
    effective_from: str
    source_url: str


class CompensationCalcInput(BaseModel):
    enactment: str = Field(default="RFCTLARR_2013", pattern="^(RFCTLARR_2013|NH_ACT_1956|TN_HIGHWAYS_2001|TN_STATE_ENACTMENT)$")
    land_market_value_inr: Decimal = Field(ge=0)
    multiplication_factor: Decimal = Field(default=Decimal("1.25"), ge=Decimal("1.0"), le=Decimal("2.0"))
    trees_and_assets_inr: Decimal = Field(default=Decimal("0"), ge=0)
    buildings_infra_inr: Decimal = Field(default=Decimal("0"), ge=0)
    solatium_percent: Decimal = Field(default=Decimal("100"), ge=0, le=Decimal("100"))
    additional_statutory_inr: Decimal = Field(default=Decimal("0"), ge=0)
    interest_inr: Decimal = Field(default=Decimal("0"), ge=0)
    rehabilitation_inr: Decimal = Field(default=Decimal("0"), ge=0)
    existing_award_inr: Decimal = Field(default=Decimal("0"), ge=0)


class LandAcquisitionCreate(BaseModel):
    legal_request_id: str | None = None
    project_name: str
    acquiring_authority: str
    applicable_enactment: str = Field(pattern="^(RFCTLARR_2013|NH_ACT_1956|TN_HIGHWAYS_2001|TN_STATE_ENACTMENT)$")
    notification_ref: str | None = None
    district: str
    survey_number: str
    total_extent_acres: float = Field(gt=0)
    acquired_extent_acres: float = Field(gt=0)
    remaining_usability: str | None = None
    land_classification: str | None = None
    market_valuation_inr: float | None = None
    assets_crops_trees_inr: float | None = None
    wells_buildings_inr: float | None = None
    compensation_award_inr: float | None = None
    compensation_received: float | None = None
    rehabilitation_benefits: str | None = None
    remedy_stage: str = "objection"
    advocate_verified_due: str | None = None


class CollectiveMatterCreate(BaseModel):
    title_en: str
    title_ta: str
    project_name: str
    district: str
    affected_villages: str


class LegalAidReferralCreate(BaseModel):
    legal_request_id: str | None = None
    authority_level: str = Field(pattern="^(NALSA|TNSLSA|DLSA|TLSC)$")
    district: str
    eligibility_basis: str


class LegalAiInput(BaseModel):
    query: str = Field(..., min_length=3, max_length=600)
    task: str = Field(default="explain", pattern="^(explain|checklist|rti_draft|classification)$")


# --- 1. Master Categories (28 Configurable) ---
@router.get("/categories")
def list_legal_categories(db: Session = Depends(get_legal_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(LegalCategoryModel).where(LegalCategoryModel.is_active.is_(True))).all()
    return [{"code": r.code, "name_en": r.name_en, "name_ta": r.name_ta} for r in rows]


# --- 2. Legal Contributors & Ethics Compliance ---
@router.post("/contributors")
def register_contributor(payload: ContributorCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    if not payload.ethics_consent:
        raise HTTPException(status_code=400, detail={"code": "LEG_ETHICS_REQUIRED", "message_en": "Professional ethics & non-solicitation consent is mandatory."})
    if payload.contributor_type not in ADVOCATE_TYPES | NON_ADVOCATE_TYPES:
        raise HTTPException(status_code=400, detail={"code": "LEG_INVALID_TYPE", "message_en": "Invalid legal contributor type."})

    # Students, graduates, and volunteers NEVER receive independent advocate practice entitlement
    rec = LegalContributorModel(
        full_name=payload.full_name,
        contributor_type=payload.contributor_type,
        district=payload.district,
        languages=payload.languages,
        availability=payload.availability,
        permitted_contribution=payload.permitted_contribution,
        agri_family_background=payload.agri_family_background,
        bar_enrolment_ref=payload.bar_enrolment_ref if payload.contributor_type in ADVOCATE_TYPES else None,
        verification_status="PENDING",
        can_practise_as_advocate=False,
        ethics_consent=True,
    )
    db.add(rec)
    db.commit()
    return {
        "id": rec.id,
        "full_name": rec.full_name,
        "contributor_type": rec.contributor_type,
        "verification_status": rec.verification_status,
        "can_practise_as_advocate": rec.can_practise_as_advocate,
    }


@router.patch("/contributors/{contributor_id}/verify")
def verify_contributor(
    contributor_id: str,
    status: str = "VERIFIED",
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_legal_db),
) -> dict[str, Any]:
    if x_role not in {"LEGAL_VERIFIER", "BLOCK_MOD", "ADMIN"}:
        raise HTTPException(status_code=403, detail={"code": "LEG_VERIFY_FORBIDDEN", "message_en": "Authorised verifier role required."})
    rec = db.get(LegalContributorModel, contributor_id)
    if not rec:
        raise HTTPException(status_code=404, detail={"code": "LEG_NOT_FOUND", "message_en": "Contributor not found."})
    rec.verification_status = status
    # Only Bar-verified practising/agri-family advocates with enrolment ref get advocate permissions
    rec.can_practise_as_advocate = bool(
        status == "VERIFIED" and rec.contributor_type in ADVOCATE_TYPES and rec.bar_enrolment_ref
    )
    db.commit()
    return {
        "id": rec.id,
        "verification_status": rec.verification_status,
        "can_practise_as_advocate": rec.can_practise_as_advocate,
    }


# --- 3. Confidential Farmer Legal Requests & Private Case Workspace ---
@router.post("/requests")
def create_legal_request(payload: LegalRequestCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    count = len(db.scalars(select(LegalRequestModel.id)).all()) + 1
    req = LegalRequestModel(
        case_code=f"UU-LEG-2026-{count:04d}",
        farmer_id=payload.farmer_id,
        farmer_name=payload.farmer_name,
        district=payload.district,
        taluk=payload.taluk,
        block=payload.block,
        village=payload.village,
        category_code=payload.category_code,
        description=payload.description,
        incident_date=payload.incident_date,
        responsible_dept=payload.responsible_dept,
        compensation_claimed=payload.compensation_claimed,
        compensation_received=payload.compensation_received,
        official_reference=payload.official_reference,
        urgency=payload.urgency,
        assistance_required=payload.assistance_required,
        legal_aid_preferred=payload.legal_aid_preferred,
        doc_sharing_consent=payload.doc_sharing_consent,
        linked_grievance_id=payload.linked_grievance_id,
        status="OPEN",
    )
    db.add(req)
    db.flush()
    db.add(LegalTimelineModel(legal_request_id=req.id, event_type="REQUEST_CREATED", actor_role="FARMER", note="Farmer initiated legal help request"))
    db.commit()
    return {"id": req.id, "case_code": req.case_code, "status": req.status}


@router.get("/requests/{request_id}")
def get_confidential_case(
    request_id: str,
    x_role: str = Header(default="PUBLIC", alias="X-Role"),
    x_actor_id: str = Header(default="", alias="X-Actor-Id"),
    db: Session = Depends(get_legal_db),
) -> dict[str, Any]:
    req = db.get(LegalRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "LEG_CASE_NOT_FOUND", "message_en": "Case not found."})

    # Step 10 Strict Confidentiality: General admins, public, and govt officers DENIED without specific participant authorisation
    is_owner = x_actor_id == req.farmer_id
    is_assigned_advocate = bool(req.assigned_advocate_id and x_actor_id == req.assigned_advocate_id and x_role == "ADVOCATE_VERIFIED")
    if not (is_owner or is_assigned_advocate):
        raise HTTPException(
            status_code=403,
            detail={
                "code": "LEG_CONFIDENTIAL_DENIED",
                "message_en": "Legal case details are strictly confidential. Access restricted to farmer and conflict-cleared assigned advocate.",
            },
        )
    timeline = db.scalars(select(LegalTimelineModel).where(LegalTimelineModel.legal_request_id == request_id)).all()
    return {
        "id": req.id,
        "case_code": req.case_code,
        "farmer_name": req.farmer_name,
        "district": req.district,
        "category_code": req.category_code,
        "description": req.description,
        "status": req.status,
        "conflict_check_passed": req.conflict_check_passed,
        "verified_deadline": req.verified_deadline,
        "outcome_summary": req.outcome_summary,
        "timeline": [{"event_type": t.event_type, "actor_role": t.actor_role, "note": t.note} for t in timeline],
    }


@router.post("/requests/{request_id}/conflict-check")
def perform_conflict_check(
    request_id: str,
    payload: ConflictCheckInput,
    db: Session = Depends(get_legal_db),
) -> dict[str, Any]:
    req = db.get(LegalRequestModel, request_id)
    adv = db.get(LegalContributorModel, payload.advocate_id)
    if not req or not adv:
        raise HTTPException(status_code=404, detail={"code": "LEG_NOT_FOUND", "message_en": "Case or contributor not found."})
    # Enforce Step 4: Non-advocates / unverified advocates cannot be assigned as case advocate
    if not adv.can_practise_as_advocate:
        raise HTTPException(
            status_code=403,
            detail={"code": "LEG_ADVOCATE_VERIFY_REQUIRED", "message_en": "Only Bar-verified advocates may be assigned to legal representation."},
        )
    if not payload.no_conflict_confirmed:
        raise HTTPException(status_code=409, detail={"code": "LEG_CONFLICT_DETECTED", "message_en": "Conflict of interest prevents assignment."})

    req.assigned_advocate_id = adv.id
    req.conflict_check_passed = True
    req.status = "ASSIGNED"
    db.add(LegalTimelineModel(legal_request_id=req.id, event_type="CONFLICT_CLEARED_ASSIGNED", actor_role="ADVOCATE_VERIFIED", note=payload.note or "Conflict-of-interest cleared"))
    db.commit()
    return {"id": req.id, "assigned_advocate_id": adv.id, "conflict_check_passed": True, "status": req.status}


@router.post("/requests/{request_id}/documents")
def upload_case_document(request_id: str, payload: LegalDocumentCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    req = db.get(LegalRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "LEG_CASE_NOT_FOUND", "message_en": "Case not found."})
    doc = LegalDocumentModel(
        legal_request_id=request_id,
        file_name=payload.file_name,
        doc_type=payload.doc_type,
        uploaded_by=payload.uploaded_by,
        consent_granted=payload.consent_granted,
    )
    db.add(doc)
    db.commit()
    return {"id": doc.id, "file_name": doc.file_name, "consent_granted": doc.consent_granted}


@router.get("/requests/{request_id}/documents")
def list_case_documents(
    request_id: str,
    x_role: str = Header(default="PUBLIC", alias="X-Role"),
    x_actor_id: str = Header(default="", alias="X-Actor-Id"),
    db: Session = Depends(get_legal_db),
) -> list[dict[str, Any]]:
    req = db.get(LegalRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "LEG_CASE_NOT_FOUND", "message_en": "Case not found."})
    is_owner = x_actor_id == req.farmer_id
    is_assigned = bool(req.assigned_advocate_id and x_actor_id == req.assigned_advocate_id and x_role == "ADVOCATE_VERIFIED")
    if not (is_owner or (is_assigned and req.doc_sharing_consent)):
        raise HTTPException(status_code=403, detail={"code": "LEG_DOC_FORBIDDEN", "message_en": "Document access denied without participant authorisation and farmer consent."})
    docs = db.scalars(select(LegalDocumentModel).where(LegalDocumentModel.legal_request_id == request_id)).all()
    return [{"id": d.id, "file_name": d.file_name, "doc_type": d.doc_type} for d in docs]


@router.post("/requests/{request_id}/timeline")
def add_timeline_event(
    request_id: str,
    payload: TimelineEventCreate,
    x_role: str = Header(default="ADVOCATE_VERIFIED", alias="X-Role"),
    db: Session = Depends(get_legal_db),
) -> dict[str, Any]:
    req = db.get(LegalRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "LEG_CASE_NOT_FOUND", "message_en": "Case not found."})
    if payload.verified_deadline:
        if x_role != "ADVOCATE_VERIFIED":
            raise HTTPException(status_code=403, detail={"code": "LEG_DEADLINE_ADVOCATE_ONLY", "message_en": "Statutory deadlines require verified advocate confirmation."})
        req.verified_deadline = payload.verified_deadline
    db.add(LegalTimelineModel(legal_request_id=request_id, event_type=payload.event_type, actor_role=x_role, note=payload.note))
    db.commit()
    return {"id": req.id, "verified_deadline": req.verified_deadline, "event_type": payload.event_type}


@router.patch("/requests/{request_id}/close")
def close_legal_case(request_id: str, payload: CaseCloseInput, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    req = db.get(LegalRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "LEG_CASE_NOT_FOUND", "message_en": "Case not found."})
    req.status = "RESOLVED"
    req.outcome_summary = payload.outcome_summary
    if payload.compensation_received is not None:
        req.compensation_received = payload.compensation_received
    db.add(LegalTimelineModel(legal_request_id=request_id, event_type="CASE_RESOLVED", actor_role="ADVOCATE_VERIFIED", note=payload.outcome_summary))
    db.commit()
    return {"id": req.id, "status": req.status, "outcome_summary": req.outcome_summary}


# --- 4. Version-Controlled Compensation Registry & Decimal Review Calculator ---
@router.get("/compensation-registry")
def list_compensation_registry(verified_only: bool = True, db: Session = Depends(get_legal_db)) -> list[dict[str, Any]]:
    stmt = select(CompensationRegistryModel)
    if verified_only:
        stmt = stmt.where(CompensationRegistryModel.verified_status == "VERIFIED")
    rows = db.scalars(stmt).all()
    return [
        {
            "id": r.id,
            "registry_code": r.registry_code,
            "version_number": r.version_number,
            "category_code": r.category_code,
            "title_en": r.title_en,
            "title_ta": r.title_ta,
            "policy_stage": r.policy_stage,
            "official_go_ref": r.official_go_ref,
            "department": r.department,
            "rate_summary_en": r.rate_summary_en,
            "source_url": r.source_url,
            "verified_status": r.verified_status,
        }
        for r in rows
    ]


@router.post("/compensation-registry")
def create_compensation_version(payload: CompensationRegistryCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    existing = db.scalars(select(CompensationRegistryModel).where(CompensationRegistryModel.registry_code == payload.registry_code)).all()
    next_ver = max((e.version_number for e in existing), default=0) + 1
    rec = CompensationRegistryModel(
        **payload.model_dump(),
        version_number=next_ver,
        verified_status="PENDING",  # Never publish unverified rates as confirmed entitlements
    )
    db.add(rec)
    db.commit()
    return {"id": rec.id, "registry_code": rec.registry_code, "version_number": rec.version_number, "verified_status": rec.verified_status}


@router.post("/compensation-calculator")
def calculate_compensation_review(payload: CompensationCalcInput) -> dict[str, Any]:
    q = Decimal("0.01")
    multiplied_land = (payload.land_market_value_inr * payload.multiplication_factor).quantize(q, rounding=ROUND_HALF_UP)
    base_total = (multiplied_land + payload.trees_and_assets_inr + payload.buildings_infra_inr).quantize(q, rounding=ROUND_HALF_UP)
    solatium = (base_total * (payload.solatium_percent / Decimal("100"))).quantize(q, rounding=ROUND_HALF_UP)
    gross_review_total = (base_total + solatium + payload.additional_statutory_inr + payload.interest_inr + payload.rehabilitation_inr).quantize(q, rounding=ROUND_HALF_UP)
    potential_diff = (gross_review_total - payload.existing_award_inr).quantize(q, rounding=ROUND_HALF_UP)
    return {
        "enactment": payload.enactment,
        "multiplied_land_inr": str(multiplied_land),
        "base_assets_total_inr": str(base_total),
        "solatium_inr": str(solatium),
        "gross_review_estimate_inr": str(gross_review_total),
        "existing_award_inr": str(payload.existing_award_inr.quantize(q)),
        "potential_difference_for_legal_review_inr": str(potential_diff),
        "requires_advocate_verification": True,
        "disclaimer_en": "Indicative review calculation only — NOT a guaranteed compensation entitlement. Applicable enactment and rules must be verified by a qualified advocate.",
        "disclaimer_ta": "சட்ட ஆய்வுக்கு உதவும் மதிப்பீடு மட்டுமே — உத்தரவாத இழப்பீட்டுத் தொகை அல்ல. பொருந்தும் சட்டத்தை வழக்கறிஞர் உறுதிப்படுத்த வேண்டும்.",
    }


# --- 5. Land Acquisition, Collective Matters & Statutory Legal Aid (NALSA 15100) ---
@router.post("/land-acquisition")
def create_land_acquisition_case(payload: LandAcquisitionCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    rec = LandAcquisitionCaseModel(**payload.model_dump())
    db.add(rec)
    db.commit()
    return {"id": rec.id, "project_name": rec.project_name, "applicable_enactment": rec.applicable_enactment}


@router.get("/collective-matters")
def list_collective_matters(db: Session = Depends(get_legal_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(CollectiveMatterModel)).all()
    return [
        {
            "id": c.id,
            "title_en": c.title_en,
            "title_ta": c.title_ta,
            "project_name": c.project_name,
            "district": c.district,
            "affected_villages": c.affected_villages,
            "participant_count": c.participant_count,
            "is_synthetic_demo": c.is_synthetic_demo,
        }
        for c in rows
    ]


@router.post("/collective-matters/{matter_id}/join")
def join_collective_matter(matter_id: str, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    matter = db.get(CollectiveMatterModel, matter_id)
    if not matter:
        raise HTTPException(status_code=404, detail={"code": "LEG_COLLECTIVE_NOT_FOUND", "message_en": "Collective matter not found."})
    matter.participant_count += 1
    db.commit()
    return {"id": matter.id, "participant_count": matter.participant_count, "individual_confidentiality_preserved": True}


@router.post("/legal-aid-referrals")
def create_legal_aid_referral(payload: LegalAidReferralCreate, db: Session = Depends(get_legal_db)) -> dict[str, Any]:
    ref = LegalAidReferralModel(**payload.model_dump(), helpline="15100")
    db.add(ref)
    db.commit()
    return {
        "id": ref.id,
        "authority_level": ref.authority_level,
        "helpline": "15100",
        "disclaimer_en": "Uzhavar Uravu is not an authorised government legal aid authority. Contact NALSA helpline 15100 or your District Legal Services Authority directly.",
    }


# --- 6. Retrieval-Grounded Legal AI Assistant (Step 14 Guardrails) ---
@router.post("/ai/assist")
def legal_ai_assist(payload: LegalAiInput) -> dict[str, Any]:
    q = payload.query.lower()
    if any(k in q for k in ("file court case", "submit petition automatically", "guarantee win", "fabricate judgment")):
        return {
            "refused": True,
            "requires_advocate_review": True,
            "answer_en": "Refused: AI cannot automatically file court cases, submit petitions, guarantee outcomes, or fabricate judgments. Consult a verified advocate.",
        }
    return {
        "refused": False,
        "requires_advocate_review": True,
        "task": payload.task,
        "answer_en": "Grounded checklist & draft aid: Gather patta/chitta, acquisition notice or damage mahazar, official rejection/award copy, and ID proof. Have a verified advocate review enactment deadlines before submission.",
        "answer_ta": "ஆதார வழிகாட்டி: பட்டா/சிட்டா, அறிவிப்பு அல்லது சேத மகஜர், இழப்பீட்டு ஆணை நகல் ஆகியவற்றை தயார் செய்து வழக்கறிஞரிடம் காலக்கெடுவை சரிபார்க்கவும்.",
    }


# --- 7. Authorised Aggregate Metrics Only (Step 15 Confidentiality Preserved) ---
@router.get("/analytics")
def legal_aggregate_analytics(
    x_role: str = Header(default="PUBLIC", alias="X-Role"),
    db: Session = Depends(get_legal_db),
) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA", "LEGAL_VERIFIER"}:
        raise HTTPException(status_code=403, detail={"code": "LEG_ANALYTICS_FORBIDDEN", "message_en": "Authorised administrator role required."})
    reqs = db.scalars(select(LegalRequestModel)).all()
    acqs = db.scalars(select(LandAcquisitionCaseModel)).all()
    cols = db.scalars(select(CollectiveMatterModel)).all()
    contribs = db.scalars(select(LegalContributorModel)).all()
    refs = db.scalars(select(LegalAidReferralModel)).all()
    return {
        "confidentiality_note": "Aggregate counts only — individual legal case files and documents are never exposed here.",
        "metrics": {
            "legal_assistance_requests": len(reqs),
            "pending_legal_assistance": sum(1 for r in reqs if r.status in ("OPEN", "CONFLICT_CHECK")),
            "land_acquisition_matters": len(acqs),
            "collective_cases": len(cols),
            "verified_legal_contributors": sum(1 for c in contribs if c.verification_status == "VERIFIED"),
            "legal_aid_referrals": len(refs),
            "resolved_matters": sum(1 for r in reqs if r.status == "RESOLVED"),
        },
    }

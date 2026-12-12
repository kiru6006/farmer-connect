from __future__ import annotations

import json
import re
from typing import Any, Generator

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from src.modules.services_db import (
    ServiceCategoryModel,
    ServiceDisputeModel,
    ServiceProviderModel,
    ServiceQuoteModel,
    ServiceRequestModel,
    ServiceStatusHistoryModel,
    ServicesSessionLocal,
    init_services_db,
)

init_services_db()

router = APIRouter(prefix="/api/v1/services", tags=["farmer-services-network"])

VERIFICATION_LEVELS = {
    "BASIC_PROFILE",
    "IDENTITY_VERIFIED",
    "BUSINESS_VERIFIED",
    "PROFESSIONAL_VERIFIED",
    "INSTITUTION_VERIFIED",
    "COMMUNITY_CONTRIBUTOR",
}

SYNONYM_GROUPS = [
    {"jcb", "ஜேசிபி", "excavator", "earthmoving", "backhoe"},
    {"borewell", "ஆழ்துளை கிணறு", "ஆழ்துளை", "drilling", "rig"},
    {"veterinary", "vet", "கால்நடை மருத்துவர்", "கால்நடை", "goat", "cow", "cattle"},
    {"harvester", "ஹார்வெஸ்டர்", "அறுவடை இயந்திரம்", "combine harvester", "paddy harvester"},
    {"coconut saplings", "தென்னை கன்றுகள்", "sapling", "nursery", "seed"},
]


def get_srv_db() -> Generator[Session, None, None]:
    db = ServicesSessionLocal()
    try:
        yield db
    finally:
        db.close()


def _expand_synonyms(query: str) -> set[str]:
    q = query.strip().lower()
    terms = {q}
    for group in SYNONYM_GROUPS:
        if any(tok in q or q in tok for tok in group):
            terms.update(group)
    return terms


class ProviderCreate(BaseModel):
    name: str = Field(..., min_length=2)
    provider_type: str
    category_code: str
    subcategories: list[str] = Field(default_factory=list)
    district: str
    taluk: str
    village: str
    farm_visit_available: bool = True
    emergency_available: bool = False
    is_free_service: bool = False
    pricing_summary: str
    credential_ref: str | None = None


class RequestCreate(BaseModel):
    farmer_name: str = Field(..., min_length=2)
    category_code: str
    subcategory: str
    description: str = Field(..., min_length=5)
    district: str
    taluk: str
    village: str
    details: dict[str, Any] = Field(default_factory=dict)
    is_emergency: bool = False
    voice_transcript: str | None = None
    voice_confirmed: bool = True


class QuoteCreate(BaseModel):
    provider_id: str
    provider_name: str
    amount_inr: float = Field(ge=0)
    pricing_basis: str
    available_date: str
    notes: str = ""


class StatusPatch(BaseModel):
    status: str
    note: str = ""


class VoiceServiceInput(BaseModel):
    transcript: str = Field(..., min_length=3)


class DisputeCreate(BaseModel):
    request_id: str | None = None
    provider_id: str | None = None
    reported_by: str
    reason: str = Field(..., min_length=5)


@router.get("/categories")
def list_categories(db: Session = Depends(get_srv_db)) -> list[dict[str, Any]]:
    rows = db.scalars(select(ServiceCategoryModel).where(ServiceCategoryModel.is_active.is_(True)).order_by(ServiceCategoryModel.group_letter)).all()
    return [
        {
            "code": r.code,
            "group_letter": r.group_letter,
            "name_en": r.name_en,
            "name_ta": r.name_ta,
            "purpose_en": r.purpose_en,
            "purpose_ta": r.purpose_ta,
        }
        for r in rows
    ]


@router.get("/search")
def search_providers(
    q: str | None = None,
    category_code: str | None = None,
    district: str | None = None,
    free_only: bool = False,
    emergency_only: bool = False,
    db: Session = Depends(get_srv_db),
) -> list[dict[str, Any]]:
    stmt = select(ServiceProviderModel)
    if category_code:
        stmt = stmt.where(ServiceProviderModel.category_code == category_code)
    if district:
        stmt = stmt.where(ServiceProviderModel.district == district)
    if free_only:
        stmt = stmt.where(ServiceProviderModel.is_free_service.is_(True))
    if emergency_only:
        stmt = stmt.where(ServiceProviderModel.emergency_available.is_(True))

    rows = db.scalars(stmt).all()
    terms = _expand_synonyms(q) if q else set()
    out = []
    for p in rows:
        subs = json.loads(p.subcategories_json or "[]")
        hay = f"{p.name} {p.category_code} {p.district} {p.taluk} {p.village} {' '.join(subs)}".lower()
        if terms and not any(t in hay for t in terms):
            continue
        out.append(
            {
                "id": p.id,
                "name": p.name,
                "provider_type": p.provider_type,
                "category_code": p.category_code,
                "subcategories": subs,
                "district": p.district,
                "taluk": p.taluk,
                "village": p.village,
                "farm_visit_available": p.farm_visit_available,
                "emergency_available": p.emergency_available,
                "is_free_service": p.is_free_service,
                "pricing_summary": p.pricing_summary,
                "verification_level": p.verification_level,
                "is_demo_data": p.is_demo_data,
            }
        )
    return out


@router.post("/providers")
def register_provider(payload: ProviderCreate, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    rec = ServiceProviderModel(
        name=payload.name,
        provider_type=payload.provider_type,
        category_code=payload.category_code,
        subcategories_json=json.dumps(payload.subcategories),
        district=payload.district,
        taluk=payload.taluk,
        village=payload.village,
        farm_visit_available=payload.farm_visit_available,
        emergency_available=payload.emergency_available,
        is_free_service=payload.is_free_service,
        pricing_summary=payload.pricing_summary,
        credential_ref=payload.credential_ref,
        verification_level="BASIC_PROFILE",
        is_demo_data=False,
    )
    db.add(rec)
    db.commit()
    return {"id": rec.id, "verification_level": rec.verification_level}


@router.patch("/providers/{provider_id}/verify")
def verify_provider(
    provider_id: str,
    level: str = "IDENTITY_VERIFIED",
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_srv_db),
) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "SRV_ADMIN_ONLY", "message_en": "Administrator role required."})
    if level not in VERIFICATION_LEVELS:
        raise HTTPException(status_code=400, detail={"code": "SRV_INVALID_LEVEL", "message_en": "Invalid verification level."})
    p = db.get(ServiceProviderModel, provider_id)
    if not p:
        raise HTTPException(status_code=404, detail={"code": "SRV_PROVIDER_NOT_FOUND", "message_en": "Provider not found."})
    p.verification_level = level
    db.commit()
    return {"id": p.id, "verification_level": p.verification_level}


@router.post("/voice/extract")
def extract_voice_service_request(payload: VoiceServiceInput) -> dict[str, Any]:
    text = payload.transcript.strip()
    low = text.lower()

    cat = None
    sub = None
    if any(k in low for k in ("ஹார்வெஸ்டர்", "harvester", "அறுவடை இயந்திரம்", "tractor", "டிராக்டர்")):
        cat, sub = "MACHINERY", "Paddy Harvester"
    elif any(k in low for k in ("கால்நடை", "vet", "ஆடு", "மாடு", "goat", "cow")):
        cat, sub = "VETERINARY", "Livestock Treatment"
    elif any(k in low for k in ("ஆழ்துளை", "borewell", "jcb", "ஜேசிபி")):
        cat, sub = "BOREWELL_WATER", "Borewell / Earthmoving"

    district = "Dharmapuri" if ("தர்மபுரி" in text or "தருமபுரி" in text or "dharmapuri" in low) else None
    taluk = "Nallampalli" if ("நல்லம்பள்ளி" in text or "nallampalli" in low) else ("Pennagaram" if ("பென்னாகரம்" in text or "pennagaram" in low) else None)

    acres: float | None = None
    if "ஐந்து ஏக்கர்" in text:
        acres = 5.0
    else:
        m = re.search(r"(\d+(?:\.\d+)?)\s*(?:ஏக்கர்|acre|acres)", low)
        if m:
            acres = float(m.group(1))

    when = "Next Week" if ("அடுத்த வாரம்" in text or "next week" in low) else None

    missing = []
    if not cat:
        missing.append("service_category")
    if not district:
        missing.append("district")

    return {
        "transcript": text,
        "extracted": {
            "category_code": cat,
            "subcategory": sub,
            "district": district,
            "taluk": taluk,
            "acres": acres,
            "preferred_time": when,
        },
        "missing_fields": missing,
        "needs_clarification": len(missing) > 0,
        "requires_confirmation": True,
        "readback_ta": f"சேவை: {sub or 'தெளிவு தேவை'}. மாவட்டம்: {district or 'தெளிவு தேவை'}{f' ({taluk})' if taluk else ''}{f'. பரப்பு: {acres} ஏக்கர்' if acres else ''}. சரி, பதிவு செய்யவா?",
    }


@router.post("/requests")
def create_service_request(payload: RequestCreate, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    if payload.voice_transcript and not payload.voice_confirmed:
        raise HTTPException(status_code=400, detail={"code": "SRV_VOICE_CONFIRM", "message_en": "Confirm Tamil voice summary before publishing."})
    count = len(db.scalars(select(ServiceRequestModel.id)).all()) + 1
    req = ServiceRequestModel(
        request_code=f"UU-SRV-2026-{count:04d}",
        farmer_name=payload.farmer_name,
        category_code=payload.category_code,
        subcategory=payload.subcategory,
        description=payload.description,
        district=payload.district,
        taluk=payload.taluk,
        village=payload.village,
        details_json=json.dumps(payload.details),
        is_emergency=payload.is_emergency,
        voice_transcript=payload.voice_transcript,
        voice_confirmed=payload.voice_confirmed,
        status="SUBMITTED",
    )
    db.add(req)
    db.flush()
    db.add(ServiceStatusHistoryModel(request_id=req.id, from_status=None, to_status="SUBMITTED", actor_role="FARMER", note="Service request submitted"))
    db.commit()
    return {"id": req.id, "request_code": req.request_code, "status": req.status}


@router.post("/requests/{request_id}/quotes")
def submit_quote(request_id: str, payload: QuoteCreate, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    req = db.get(ServiceRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "SRV_REQ_NOT_FOUND", "message_en": "Request not found."})
    q = ServiceQuoteModel(request_id=request_id, **payload.model_dump())
    prev = req.status
    req.status = "QUOTATION_RECEIVED"
    db.add(q)
    db.add(ServiceStatusHistoryModel(request_id=request_id, from_status=prev, to_status="QUOTATION_RECEIVED", actor_role="PROVIDER", note=f"Quote ₹{payload.amount_inr}"))
    db.commit()
    return {"id": q.id, "request_status": req.status, "amount_inr": q.amount_inr}


@router.post("/requests/{request_id}/accept-quote/{quote_id}")
def accept_quote_to_booking(request_id: str, quote_id: str, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    req = db.get(ServiceRequestModel, request_id)
    q = db.get(ServiceQuoteModel, quote_id)
    if not req or not q or q.request_id != request_id:
        raise HTTPException(status_code=404, detail={"code": "SRV_QUOTE_NOT_FOUND", "message_en": "Request or quote not found."})
    q.status = "ACCEPTED"
    prev = req.status
    req.accepted_quote_id = quote_id
    req.status = "SCHEDULED"
    db.add(ServiceStatusHistoryModel(request_id=request_id, from_status=prev, to_status="SCHEDULED", actor_role="FARMER", note="Farmer accepted quote — confirmed booking"))
    db.commit()
    return {"request_id": req.id, "accepted_quote_id": quote_id, "status": req.status}


@router.patch("/requests/{request_id}/status")
def update_request_status(request_id: str, payload: StatusPatch, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    req = db.get(ServiceRequestModel, request_id)
    if not req:
        raise HTTPException(status_code=404, detail={"code": "SRV_REQ_NOT_FOUND", "message_en": "Request not found."})
    prev = req.status
    req.status = payload.status
    db.add(ServiceStatusHistoryModel(request_id=request_id, from_status=prev, to_status=payload.status, actor_role="USER", note=payload.note))
    db.commit()
    return {"id": req.id, "from_status": prev, "status": req.status}


@router.post("/disputes")
def create_dispute(payload: DisputeCreate, db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    d = ServiceDisputeModel(**payload.model_dump())
    db.add(d)
    db.commit()
    return {"id": d.id, "status": d.status}


@router.get("/analytics")
def service_demand_analytics(x_role: str = Header(default="PUBLIC", alias="X-Role"), db: Session = Depends(get_srv_db)) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "SRV_ANALYTICS_FORBIDDEN", "message_en": "Authorised administrator role required."})
    provs = db.scalars(select(ServiceProviderModel)).all()
    reqs = db.scalars(select(ServiceRequestModel)).all()
    by_cat: dict[str, int] = {}
    for r in reqs:
        by_cat[r.category_code] = by_cat.get(r.category_code, 0) + 1
    return {
        "total_providers": len(provs),
        "free_providers": sum(1 for p in provs if p.is_free_service),
        "total_requests": len(reqs),
        "completed_requests": sum(1 for r in reqs if r.status == "COMPLETED"),
        "requests_by_category": by_cat,
    }

from __future__ import annotations

import json
import re
from typing import Any, Generator

from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from src.modules.exchange_db import (
    BuyerRequirementModel,
    ExchangePostModel,
    ExchangeSessionLocal,
    ExpertProfileModel,
    ExpertResponseModel,
    FarmerQueryModel,
    LocationMasterModel,
    ProduceListingModel,
    SeedNurseryModel,
    TransportAllocationModel,
    TransportOfferingModel,
    init_exchange_db,
)

init_exchange_db()

router = APIRouter(prefix="/api/v1/exchange", tags=["uzhavar-exchange-doc26"])


def get_ex_db() -> Generator[Session, None, None]:
    db = ExchangeSessionLocal()
    try:
        yield db
    finally:
        db.close()


class VoiceExtractInput(BaseModel):
    transcript: str = Field(..., min_length=3)


class PostCreate(BaseModel):
    post_type: str
    owner_id: str
    owner_name: str
    title: str
    summary: str
    crop_or_item: str | None = None
    quantity: float | None = None
    unit: str | None = None
    expected_price_inr: float | None = None
    district: str
    taluk_or_block: str
    village_approx: str
    exact_pickup_priv: str | None = None
    voice_transcript: str | None = None
    voice_confirmed: bool = True


class ProduceCreate(BaseModel):
    owner_name: str
    crop_name: str
    variety: str | None = None
    total_quantity: float = Field(gt=0)
    unit: str = "kg"
    grade: str | None = None
    expected_price_inr: float | None = Field(default=None, ge=0)
    negotiable: bool = True
    district: str
    taluk: str
    village_approx: str


class ProduceAllocateInput(BaseModel):
    quantity: float = Field(gt=0)
    buyer_name: str


class TransportOfferingCreate(BaseModel):
    provider_name: str
    vehicle_type: str
    origin_district: str
    destination_market: str
    total_capacity_kg: float = Field(gt=0)
    est_cost_per_kg_inr: float = Field(gt=0, default=2.0)
    departure_date: str


class TransportAllocateInput(BaseModel):
    offering_id: str
    farmer_name: str
    crop_name: str
    weight_kg: float = Field(gt=0)


class ExpertCreate(BaseModel):
    full_name: str
    district: str
    specialisations: list[str] = Field(min_length=1)
    service_mode: str = Field(default="FREE", pattern="^(FREE|PAID|HYBRID)$")
    credential_ref: str | None = None


class QueryCreate(BaseModel):
    farmer_name: str
    district: str
    crop_name: str
    question: str = Field(..., min_length=5)


class QueryResponseCreate(BaseModel):
    author_name: str
    body: str = Field(..., min_length=3)
    source_ref: str | None = None
    is_followup: bool = False


class SeedNurseryCreate(BaseModel):
    provider_name: str
    item_type: str = Field(pattern="^(SEED|NURSERY|PLANT_SERVICE)$")
    crop_or_plant: str
    district: str
    service_mode: str = Field(default="PAID", pattern="^(FREE|PAID)$")
    licence_ref: str | None = None


# --- 1. Voice-First Tamil/English Extraction (Section 6) ---
@router.post("/voice/extract")
def extract_voice_post(payload: VoiceExtractInput) -> dict[str, Any]:
    text = payload.transcript.strip()
    low = text.lower()

    post_type = "I Have Produce"
    if any(k in low for k in ("வாகனம்", "transport", "லாரி", "டெம்போ", "கொண்டு செல்ல")):
        post_type = "Need Transport"
    elif any(k in low for k in ("விதை", "seed")):
        post_type = "I Have Seeds"
    elif any(k in low for k in ("வாங்குபவர்", "buyer")):
        post_type = "I Need Buyers"

    crop = None
    crop_map = [
        ("தக்காளி", "Tomato"), ("tomato", "Tomato"),
        ("மாம்பழம்", "Mango"), ("mango", "Mango"),
        ("ராகி", "Finger Millet"), ("ragi", "Finger Millet"),
        ("மஞ்சள்", "Turmeric"), ("turmeric", "Turmeric"),
        ("நெல்", "Paddy"), ("paddy", "Paddy"),
    ]
    for token, canonical in crop_map:
        if token in low:
            crop = canonical
            break

    qty: float | None = None
    if "ஆயிரம்" in text:
        qty = 1000.0
    else:
        m = re.search(r"(\d+(?:\.\d+)?)\s*(?:கிலோ|kg|quintal|tonne)", low)
        if m:
            qty = float(m.group(1))

    district = "Dharmapuri" if ("தர்மபுரி" in text or "தருமபுரி" in text or "dharmapuri" in low) else ("Krishnagiri" if ("கிருஷ்ணகிரி" in text or "krishnagiri" in low) else None)
    taluk = "Karimangalam" if ("காரிமங்கலம்" in text or "காரிமங்கலத்தில்" in text or "karimangalam" in low) else None
    dest = "Hosur" if ("ஓசூர்" in text or "hosur" in low) else ("Salem" if ("சேலம்" in text or "salem" in low) else None)

    missing = []
    if not crop:
        missing.append("produce")
    if qty is None:
        missing.append("quantity")
    if not district:
        missing.append("district")

    return {
        "transcript": text,
        "extracted": {
            "post_type": post_type,
            "produce": crop,
            "quantity_kg": qty,
            "district": district,
            "taluk": taluk,
            "destination": dest,
        },
        "missing_fields": missing,
        "needs_clarification": len(missing) > 0,
        "requires_confirmation": True,
        "readback_ta": f"வகை: {post_type}. பொருள்: {crop or 'தெளிவு தேவை'}. அளவு: {int(qty) if qty else 'தெளிவு தேவை'} கிலோ. மாவட்டம்: {district or 'தெளிவு தேவை'}. உறுதிப்படுத்தவா?",
    }


# --- 2. Community Feed Posts (Private Exact Pickup Protected) ---
@router.post("/posts")
def create_post(payload: PostCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    if payload.voice_transcript and not payload.voice_confirmed:
        raise HTTPException(status_code=400, detail={"code": "EX_VOICE_CONFIRM_REQUIRED", "message_en": "Voice post requires explicit farmer confirmation before publishing."})
    rec = ExchangePostModel(**payload.model_dump())
    db.add(rec)
    db.commit()
    return {"id": rec.id, "post_type": rec.post_type, "village_approx": rec.village_approx}


@router.get("/posts")
def list_posts(post_type: str | None = None, district: str | None = None, db: Session = Depends(get_ex_db)) -> list[dict[str, Any]]:
    stmt = select(ExchangePostModel)
    if post_type:
        stmt = stmt.where(ExchangePostModel.post_type == post_type)
    if district:
        stmt = stmt.where(ExchangePostModel.district == district)
    rows = db.scalars(stmt).all()
    # Public feed NEVER exposes exact_pickup_priv coordinates
    return [
        {
            "id": r.id,
            "post_type": r.post_type,
            "owner_name": r.owner_name,
            "title": r.title,
            "summary": r.summary,
            "crop_or_item": r.crop_or_item,
            "quantity": r.quantity,
            "unit": r.unit,
            "expected_price_inr": r.expected_price_inr,
            "is_official_price": r.is_official_price,
            "district": r.district,
            "taluk_or_block": r.taluk_or_block,
            "village_approx": r.village_approx,
        }
        for r in rows
    ]


# --- 3. Produce & Partial Quantity Allocation ---
@router.post("/produce")
def create_produce(payload: ProduceCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    rec = ProduceListingModel(**payload.model_dump(), available_quantity=payload.total_quantity)
    db.add(rec)
    db.commit()
    return {"id": rec.id, "crop_name": rec.crop_name, "available_quantity": rec.available_quantity}


@router.post("/produce/{listing_id}/allocate")
def allocate_produce_quantity(listing_id: str, payload: ProduceAllocateInput, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    lot = db.get(ProduceListingModel, listing_id)
    if not lot:
        raise HTTPException(status_code=404, detail={"code": "EX_PRODUCE_NOT_FOUND", "message_en": "Produce listing not found."})
    if payload.quantity > lot.available_quantity:
        raise HTTPException(status_code=409, detail={"code": "EX_QTY_EXCEEDED", "message_en": "Requested quantity exceeds available produce."})
    lot.available_quantity = round(lot.available_quantity - payload.quantity, 3)
    db.commit()
    return {"id": lot.id, "allocated": payload.quantity, "remaining_quantity": lot.available_quantity}


# --- 4. Shared Transport & Overbooking Prevention ---
@router.post("/transport/offerings")
def create_transport_offering(payload: TransportOfferingCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    rec = TransportOfferingModel(**payload.model_dump(), available_capacity_kg=payload.total_capacity_kg)
    db.add(rec)
    db.commit()
    return {"id": rec.id, "available_capacity_kg": rec.available_capacity_kg}


@router.post("/transport/allocations")
def allocate_transport(payload: TransportAllocateInput, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    off = db.get(TransportOfferingModel, payload.offering_id)
    if not off:
        raise HTTPException(status_code=404, detail={"code": "EX_TRANSPORT_NOT_FOUND", "message_en": "Vehicle offering not found."})
    if payload.weight_kg > off.available_capacity_kg:
        raise HTTPException(status_code=409, detail={"code": "EX_OVERBOOKED", "message_en": f"Vehicle overbooking prevented: only {off.available_capacity_kg} kg spare capacity."})
    off.available_capacity_kg = round(off.available_capacity_kg - payload.weight_kg, 2)
    est_cost = round(payload.weight_kg * off.est_cost_per_kg_inr, 2)
    alloc = TransportAllocationModel(
        offering_id=off.id,
        farmer_name=payload.farmer_name,
        crop_name=payload.crop_name,
        weight_kg=payload.weight_kg,
        est_share_inr=est_cost,
    )
    db.add(alloc)
    db.commit()
    return {"id": alloc.id, "est_share_inr": est_cost, "remaining_capacity_kg": off.available_capacity_kg}


# --- 5. Agricultural Experts & Q&A ---
@router.post("/experts")
def register_expert(payload: ExpertCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    rec = ExpertProfileModel(
        full_name=payload.full_name,
        district=payload.district,
        specialisations_json=json.dumps(payload.specialisations),
        service_mode=payload.service_mode,
        credential_ref=payload.credential_ref,
        community_verified=True,
        professional_verified=False,  # Separate professional verification workflow
    )
    db.add(rec)
    db.commit()
    return {
        "id": rec.id,
        "community_verified": rec.community_verified,
        "professional_verified": rec.professional_verified,
        "specialisations": payload.specialisations,
    }


@router.patch("/experts/{expert_id}/verify-professional")
def verify_expert_professional(
    expert_id: str,
    x_role: str = Header(default="FARMER", alias="X-Role"),
    db: Session = Depends(get_ex_db),
) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "EX_VERIFY_FORBIDDEN", "message_en": "Moderator/Admin required."})
    exp = db.get(ExpertProfileModel, expert_id)
    if not exp:
        raise HTTPException(status_code=404, detail={"code": "EX_EXPERT_NOT_FOUND", "message_en": "Expert not found."})
    exp.professional_verified = True
    db.commit()
    return {"id": exp.id, "community_verified": exp.community_verified, "professional_verified": exp.professional_verified}


@router.post("/queries")
def create_query(payload: QueryCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    q = FarmerQueryModel(**payload.model_dump())
    db.add(q)
    db.commit()
    return {"id": q.id, "status": q.status}


@router.post("/queries/{query_id}/responses")
def add_query_response(query_id: str, payload: QueryResponseCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    q = db.get(FarmerQueryModel, query_id)
    if not q:
        raise HTTPException(status_code=404, detail={"code": "EX_QUERY_NOT_FOUND", "message_en": "Query not found."})
    resp = ExpertResponseModel(query_id=query_id, **payload.model_dump())
    q.status = "ANSWERED"
    db.add(resp)
    db.commit()
    return {"id": resp.id, "query_id": query_id, "is_followup": resp.is_followup}


# --- 6. Seeds/Nurseries, Dual Locations & Aggregate Analytics ---
@router.post("/seeds-nurseries")
def create_seed_nursery(payload: SeedNurseryCreate, db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    rec = SeedNurseryModel(**payload.model_dump())
    db.add(rec)
    db.commit()
    return {"id": rec.id, "service_mode": rec.service_mode, "item_type": rec.item_type}


@router.get("/locations")
def list_dual_locations(hierarchy_type: str | None = None, db: Session = Depends(get_ex_db)) -> list[dict[str, Any]]:
    stmt = select(LocationMasterModel)
    if hierarchy_type:
        stmt = stmt.where(LocationMasterModel.hierarchy_type == hierarchy_type)
    rows = db.scalars(stmt).all()
    return [
        {"lgd_code": r.lgd_code, "hierarchy_type": r.hierarchy_type, "level": r.level, "name_en": r.name_en, "name_ta": r.name_ta}
        for r in rows
    ]


@router.get("/analytics")
def exchange_analytics(x_role: str = Header(default="PUBLIC", alias="X-Role"), db: Session = Depends(get_ex_db)) -> dict[str, Any]:
    if x_role not in {"ADMIN", "BLOCK_MOD", "MLA"}:
        raise HTTPException(status_code=403, detail={"code": "EX_ANALYTICS_FORBIDDEN", "message_en": "Authorised role required."})
    return {
        "produce_listings": len(db.scalars(select(ProduceListingModel.id)).all()),
        "buyer_requirements": len(db.scalars(select(BuyerRequirementModel.id)).all()),
        "transport_offerings": len(db.scalars(select(TransportOfferingModel.id)).all()),
        "agricultural_experts": len(db.scalars(select(ExpertProfileModel.id)).all()),
        "seed_nursery_providers": len(db.scalars(select(SeedNurseryModel.id)).all()),
        "farmer_queries": len(db.scalars(select(FarmerQueryModel.id)).all()),
        "expert_responses": len(db.scalars(select(ExpertResponseModel.id)).all()),
    }

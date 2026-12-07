from __future__ import annotations

from typing import Any
from uuid import uuid4

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from src.core.store import store, utc_now

router = APIRouter(prefix="/api/v1", tags=["r3-fpo-commerce-water"])


def _ensure_r3() -> None:
    if not hasattr(store, "fpo_listings"):
        store.fpo_listings = [  # type: ignore[attr-defined]
            {
                "id": "LOT-01",
                "org_name": "Pennagaram Millet FPO",
                "category": "produce_lot",
                "title_en": "Organic Finger Millet (Ragi) — 12 Tonne FPO Lot",
                "title_ta": "இயற்கை ராகி — 12 டன் FPO மொத்தத் தொகுதி",
                "quantity_kg": 12000,
                "indicative_price_inr_per_kg": 38.5,
                "district_id": "TN-DPI",
                "verified_seller": True,
                "licence_number": None,
                "enquiries": [],
            },
            {
                "id": "LOT-02",
                "org_name": "Krishnagiri Mango FPC",
                "category": "nursery",
                "title_en": "Certified Alphonso & Banganapalli Grafts (2,000 Saplings)",
                "title_ta": "சான்றளிக்கப்பட்ட மாங்கன்றுகள் (2,000 கன்றுகள்)",
                "quantity_kg": 2000,
                "indicative_price_inr_per_kg": 95.0,
                "district_id": "TN-KGI",
                "verified_seller": True,
                "licence_number": "TN-HORT-NUR-2026-441",
                "enquiries": [],
            },
        ]
    if not hasattr(store, "water_resources"):
        store.water_resources = [  # type: ignore[attr-defined]
            {
                "id": "W-01",
                "name_en": "Perumbalai Irrigation Tank",
                "name_ta": "பெரும்பாலை பாசன ஏரி",
                "resource_type": "tank",
                "district_id": "TN-DPI",
                "storage_percent": 42,
                "needs_desilting": True,
            },
            {
                "id": "W-02",
                "name_en": "Barur Main Canal Feeder",
                "name_ta": "பாரூர் பிரதான பாசனக் கால்வாய்",
                "resource_type": "canal",
                "district_id": "TN-KGI",
                "storage_percent": 68,
                "needs_desilting": False,
            },
        ]


class ListingCreate(BaseModel):
    org_name: str
    category: str = Field(pattern="^(produce_lot|nursery|certified_seeds)$")
    title_en: str
    title_ta: str
    quantity_kg: float = Field(gt=0)
    indicative_price_inr_per_kg: float = Field(gt=0)
    district_id: str
    verified_seller: bool = True
    licence_number: str | None = None


class EnquiryCreate(BaseModel):
    buyer_name: str
    requested_qty_kg: float = Field(gt=0)
    note: str = ""


@router.get("/marketplace/listings")
def list_fpo_listings(district_id: str | None = None) -> list[dict[str, Any]]:
    _ensure_r3()
    items = store.fpo_listings  # type: ignore[attr-defined]
    if district_id:
        return [x for x in items if x["district_id"] == district_id]
    return items


@router.post("/marketplace/listings")
def create_fpo_listing(payload: ListingCreate) -> dict[str, Any]:
    _ensure_r3()
    if payload.category in ("nursery", "certified_seeds") and not payload.licence_number:
        raise HTTPException(
            status_code=400,
            detail={
                "code": "MKT_LICENCE_REQUIRED",
                "message_en": "Valid nursery or seed licence number is mandatory for regulated inputs.",
            },
        )
    listing = {
        "id": f"LOT-{len(store.fpo_listings) + 1:02d}",  # type: ignore[attr-defined]
        "org_name": payload.org_name,
        "category": payload.category,
        "title_en": payload.title_en,
        "title_ta": payload.title_ta,
        "quantity_kg": payload.quantity_kg,
        "indicative_price_inr_per_kg": payload.indicative_price_inr_per_kg,
        "district_id": payload.district_id,
        "verified_seller": payload.verified_seller,
        "licence_number": payload.licence_number,
        "enquiries": [],
        "payment_supported": False,
        "created_at": utc_now(),
    }
    store.fpo_listings.append(listing)  # type: ignore[attr-defined]
    return listing


@router.post("/marketplace/listings/{listing_id}/enquiries")
def submit_enquiry(listing_id: str, payload: EnquiryCreate) -> dict[str, Any]:
    _ensure_r3()
    for lot in store.fpo_listings:  # type: ignore[attr-defined]
        if lot["id"] == listing_id:
            enq = {
                "id": f"ENQ-{uuid4().hex[:6].upper()}",
                "buyer_name": payload.buyer_name,
                "requested_qty_kg": payload.requested_qty_kg,
                "note": payload.note,
                "created_at": utc_now(),
            }
            lot["enquiries"].append(enq)
            return enq
    raise HTTPException(status_code=404, detail={"code": "MKT_NOT_FOUND", "message_en": "Listing not found."})


@router.get("/water-resources")
def list_water_resources(district_id: str | None = None) -> list[dict[str, Any]]:
    _ensure_r3()
    items = store.water_resources  # type: ignore[attr-defined]
    if district_id:
        return [w for w in items if w["district_id"] == district_id]
    return items

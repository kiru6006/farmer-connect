from __future__ import annotations

from typing import Any
from uuid import uuid4

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from src.core.store import store, utc_now

router = APIRouter(prefix="/api/v1", tags=["r2-relief-aid-moderation"])

# R2 In-Memory Collections attached to store lazily
def _ensure_r2() -> None:
    if not hasattr(store, "incidents"):
        store.incidents = []  # type: ignore[attr-defined]
    if not hasattr(store, "help_posts"):
        store.help_posts = [  # type: ignore[attr-defined]
            {
                "id": "H-01",
                "post_type": "OFFER",
                "category": "seeds",
                "title_en": "Free Traditional Ragi Seeds (15 kg) — Perumbalai",
                "title_ta": "இலவச பாரம்பரிய ராகி விதைகள் (15 கிலோ) — பெரும்பாலை",
                "district_id": "TN-DPI",
                "is_free": True,
                "status": "OPEN",
            },
            {
                "id": "H-02",
                "post_type": "REQUEST",
                "category": "fodder",
                "title_en": "Need Green Fodder for 4 Dairy Cows — Hosur Block",
                "title_ta": "4 கறவை மாடுகளுக்கு பசுந்தீவனம் தேவை — ஓசூர் வட்டாரம்",
                "district_id": "TN-KGI",
                "is_free": True,
                "status": "OPEN",
            },
        ]
    if not hasattr(store, "moderation_items"):
        store.moderation_items = [  # type: ignore[attr-defined]
            {
                "id": "MOD-ITEM-01",
                "target_type": "POST",
                "target_id": "POST-901",
                "reason": "Unverified pesticide dosage claim flagged for removal",
                "status": "OPEN",
                "outcome": None,
            }
        ]


class GrievanceEventInput(BaseModel):
    event_type: str
    actor_id: str
    note: str = ""
    ref_no: str | None = None


class IncidentCreate(BaseModel):
    reported_by: str
    incident_type: str
    district_id: str
    crop_or_animal: str
    affected_acres: float = Field(ge=0)
    damage_percent: int = Field(ge=0, le=100)
    input_cost_per_acre_inr: float = Field(ge=0, default=50000)


class HelpPostCreate(BaseModel):
    posted_by: str
    post_type: str = Field(pattern="^(OFFER|REQUEST)$")
    category: str
    title_en: str
    title_ta: str
    district_id: str


class ModerationResolveInput(BaseModel):
    resolved_by: str
    outcome: str = Field(pattern="^(APPROVED|REMOVED|ESCALATED)$")
    reason: str = ""


@router.post("/grievances/{grievance_id}/events")
def append_grievance_event(grievance_id: str, payload: GrievanceEventInput) -> dict[str, Any]:
    g = store.grievances.get(grievance_id)
    if not g:
        raise HTTPException(status_code=404, detail={"code": "GRV_NOT_FOUND", "message_en": "Grievance not found."})
    ev = {
        "event_type": payload.event_type,
        "actor_id": payload.actor_id,
        "note": payload.note,
        "ref_no": payload.ref_no,
        "occurred_at": utc_now(),
    }
    g["timeline"].append(ev)
    g["status"] = payload.event_type
    store.record_audit(payload.actor_id, f"GRIEVANCE_{payload.event_type}", "GRIEVANCE", grievance_id, payload.note)
    return g


@router.post("/grievances/{grievance_id}/endorse")
def endorse_grievance(grievance_id: str) -> dict[str, Any]:
    g = store.grievances.get(grievance_id)
    if not g:
        raise HTTPException(status_code=404, detail={"code": "GRV_NOT_FOUND", "message_en": "Grievance not found."})
    g["endorsements"] += 1
    return {"id": grievance_id, "endorsements": g["endorsements"]}


@router.post("/incidents")
def report_incident(payload: IncidentCreate) -> dict[str, Any]:
    _ensure_r2()
    est_loss = round(payload.affected_acres * payload.input_cost_per_acre_inr * (payload.damage_percent / 100.0), 2)
    indicative_relief = round(payload.affected_acres * 13500, 2) if payload.damage_percent >= 33 else 0.0
    record = {
        "id": f"INC-{uuid4().hex[:6].upper()}",
        "reported_by": payload.reported_by,
        "incident_type": payload.incident_type,
        "district_id": payload.district_id,
        "crop_or_animal": payload.crop_or_animal,
        "affected_acres": payload.affected_acres,
        "damage_percent": payload.damage_percent,
        "estimated_loss_inr": est_loss,
        "indicative_relief_band_inr": indicative_relief,
        "disclaimer_en": "Farmer-estimated figure only — NOT an approved compensation amount.",
        "status": "REPORTED",
        "created_at": utc_now(),
    }
    store.incidents.append(record)  # type: ignore[attr-defined]
    return record


@router.get("/incidents")
def list_incidents(district_id: str | None = None) -> list[dict[str, Any]]:
    _ensure_r2()
    items = store.incidents  # type: ignore[attr-defined]
    if district_id:
        return [i for i in items if i["district_id"] == district_id]
    return items


@router.get("/assistance/posts")
def list_help_posts(district_id: str | None = None) -> list[dict[str, Any]]:
    _ensure_r2()
    items = store.help_posts  # type: ignore[attr-defined]
    if district_id:
        return [h for h in items if h["district_id"] == district_id]
    return items


@router.post("/assistance/posts")
def create_help_post(payload: HelpPostCreate) -> dict[str, Any]:
    _ensure_r2()
    post = {
        "id": f"H-{len(store.help_posts) + 1:02d}",  # type: ignore[attr-defined]
        "posted_by": payload.posted_by,
        "post_type": payload.post_type,
        "category": payload.category,
        "title_en": payload.title_en,
        "title_ta": payload.title_ta,
        "district_id": payload.district_id,
        "is_free": True,
        "status": "OPEN",
        "created_at": utc_now(),
    }
    store.help_posts.append(post)  # type: ignore[attr-defined]
    return post


@router.get("/admin/moderation")
def list_moderation_queue() -> list[dict[str, Any]]:
    _ensure_r2()
    return store.moderation_items  # type: ignore[attr-defined]


@router.post("/admin/moderation/{item_id}/resolve")
def resolve_moderation_item(item_id: str, payload: ModerationResolveInput) -> dict[str, Any]:
    _ensure_r2()
    for item in store.moderation_items:  # type: ignore[attr-defined]
        if item["id"] == item_id:
            item["status"] = "RESOLVED"
            item["outcome"] = payload.outcome
            item["resolved_by"] = payload.resolved_by
            store.record_audit(payload.resolved_by, f"MODERATION_{payload.outcome}", "MODERATION_ITEM", item_id, payload.reason)
            return item
    raise HTTPException(status_code=404, detail={"code": "MOD_NOT_FOUND", "message_en": "Moderation item not found."})


@router.get("/admin/audit")
def list_audit_logs() -> list[dict[str, Any]]:
    return store.audit_logs

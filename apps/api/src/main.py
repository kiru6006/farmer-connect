from __future__ import annotations

from typing import Any
from uuid import uuid4

from fastapi import FastAPI, Header, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from src.core.store import hash_phone, store, utc_now
from src.modules.r2_router import router as r2_router
from src.modules.r3_router import router as r3_router
from src.modules.r4_router import router as r4_router
from src.modules.r5_router import router as r5_router
from src.modules.employment_router import router as employment_router
from src.modules.legal_router import router as legal_router
from src.modules.exchange_router import router as exchange_router
from src.modules.services_router import router as services_router
from src.modules.geo_router import router as geo_router

app = FastAPI(
    title="Uzhavar Uravu (TN-IFN) API",
    version="3.5.0",
    description="Tamil Nadu Integrated Farmers Network, Geo Master, Employment, Legal, Exchange & Services",
)
app.include_router(r2_router)
app.include_router(r3_router)
app.include_router(r4_router)
app.include_router(r5_router)
app.include_router(employment_router)
app.include_router(legal_router)
app.include_router(exchange_router)
app.include_router(services_router)
app.include_router(geo_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class OtpRequest(BaseModel):
    phone: str = Field(..., min_length=10, max_length=15)


class OtpVerify(BaseModel):
    phone: str
    otp: str = Field(..., min_length=6, max_length=6)


class ConsentInput(BaseModel):
    user_id: str
    purpose: str
    policy_version: str = "1.0"
    granted: bool


class SchemeDraftInput(BaseModel):
    scheme_code: str
    name_en: str
    name_ta: str
    source_url: str
    edited_by: str
    rules: list[dict[str, Any]] = Field(default_factory=list)


class SchemeVerifyInput(BaseModel):
    verified_by: str


class SchemeMatchRequest(BaseModel):
    farmer_category: str
    land_band: str
    water_source: str
    state_code: str = "TN"


class GrievanceCreate(BaseModel):
    reported_by: str
    category: str
    title: str
    district_id: str


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "uzhavar-uravu-api", "phase": "R5"}


@app.post("/api/v1/auth/otp/request")
def request_otp(payload: OtpRequest) -> dict[str, Any]:
    key = hash_phone(payload.phone)
    rec = store.otp_requests.get(key, {"count": 0})
    if rec["count"] >= 3:
        raise HTTPException(
            status_code=429,
            detail={
                "code": "AUTH_RATE_LIMIT",
                "message_en": "OTP limit exceeded (max 3 per 10 min).",
                "message_ta": "OTP வரம்பு முடிந்தது (10 நிமிடத்தில் அதிகபட்சம் 3).",
            },
        )
    store.otp_requests[key] = {"count": rec["count"] + 1, "otp": "123456", "attempts": 0}
    return {"status": "sent", "ttl_seconds": 300, "phone_masked": f"******{payload.phone[-4:]}"}


@app.post("/api/v1/auth/otp/verify")
def verify_otp(payload: OtpVerify) -> dict[str, Any]:
    key = hash_phone(payload.phone)
    rec = store.otp_requests.get(key)
    if not rec or rec["otp"] != payload.otp:
        raise HTTPException(status_code=401, detail={"code": "AUTH_INVALID_OTP", "message_en": "Invalid OTP."})
    return {
        "access_token": f"uu_jwt_{uuid4().hex}",
        "token_type": "bearer",
        "expires_in": 900,
    }


@app.post("/api/v1/me/consents")
def record_consent(payload: ConsentInput) -> dict[str, Any]:
    entry = {
        "id": str(uuid4()),
        "user_id": payload.user_id,
        "purpose": payload.purpose,
        "policy_version": payload.policy_version,
        "granted": payload.granted,
        "recorded_at": utc_now(),
    }
    store.consents.append(entry)
    store.record_audit(payload.user_id, "CONSENT_UPDATED", "CONSENT", entry["id"], payload.purpose)
    return entry


@app.get("/api/v1/geo/units")
def list_geo_units(level: str | None = None, parent_id: str | None = None) -> list[dict[str, Any]]:
    units = store.geo_units
    if level:
        units = [u for u in units if u["level"] == level]
    if parent_id:
        units = [u for u in units if u["parent_id"] == parent_id]
    return units


@app.get("/api/v1/directory/search")
def search_directory(district_id: str | None = None, crop: str | None = None) -> list[dict[str, Any]]:
    results = store.farmers
    if district_id:
        results = [f for f in results if f["district_id"] == district_id]
    if crop:
        q = crop.lower()
        results = [f for f in results if any(q in c.lower() for c in f["crops"])]
    # Enforce DPDP: phone never exposed in directory search
    return [{k: v for k, v in f.items() if "phone" not in k} for f in results]


@app.get("/api/v1/schemes")
def list_schemes(state_code: str = "TN") -> list[dict[str, Any]]:
    return [
        s
        for s in store.schemes.values()
        if s["publication_status"] == "PUBLISHED" and s["state_code"] == state_code
    ]


@app.post("/api/v1/admin/schemes/drafts")
def create_scheme_draft(payload: SchemeDraftInput) -> dict[str, Any]:
    draft = {
        "scheme_code": payload.scheme_code,
        "version_number": 1,
        "state_code": "TN",
        "name_en": payload.name_en,
        "name_ta": payload.name_ta,
        "source_url": payload.source_url,
        "verified_on": None,
        "edited_by": payload.edited_by,
        "verified_by": None,
        "publication_status": "DRAFT",
        "rules": payload.rules,
    }
    store.schemes[payload.scheme_code] = draft
    store.record_audit(payload.edited_by, "SCHEME_DRAFT_CREATED", "SCHEME", payload.scheme_code)
    return draft


@app.post("/api/v1/admin/schemes/{scheme_code}/verify")
def verify_scheme(scheme_code: str, payload: SchemeVerifyInput) -> dict[str, Any]:
    scheme = store.schemes.get(scheme_code)
    if not scheme:
        raise HTTPException(status_code=404, detail={"code": "SCH_NOT_FOUND", "message_en": "Scheme not found."})
    # Two-step publishing guardrail: editor cannot self-verify
    if payload.verified_by == scheme["edited_by"]:
        raise HTTPException(
            status_code=403,
            detail={
                "code": "SCH_TWO_STEP_REQUIRED",
                "message_en": "Two-step publish violation: verifier must differ from editor.",
            },
        )
    scheme["verified_by"] = payload.verified_by
    scheme["verified_on"] = utc_now()[:10]
    scheme["publication_status"] = "PUBLISHED"
    store.record_audit(payload.verified_by, "SCHEME_PUBLISHED", "SCHEME", scheme_code)
    return scheme


@app.post("/api/v1/me/scheme-matches")
def match_schemes(payload: SchemeMatchRequest) -> dict[str, Any]:
    matches = []
    for s in store.schemes.values():
        if s["publication_status"] != "PUBLISHED" or s["state_code"] != payload.state_code:
            continue
        passed, failed = [], []
        for r in s["rules"]:
            val = getattr(payload, r["field"], None)
            if val in r["allowed"]:
                passed.append(r["reason"])
            else:
                failed.append(r["reason"])
        matches.append(
            {
                "scheme_code": s["scheme_code"],
                "eligible": len(failed) == 0,
                "source_url": s["source_url"],
                "verified_on": s["verified_on"],
                "passed_rules": passed,
                "failed_rules": failed,
            }
        )
    return {
        "evaluated_at": utc_now(),
        "disclaimer_en": "Informational match only — not government approval.",
        "matches": matches,
    }


@app.get("/api/v1/prices")
def get_prices(district_id: str | None = None) -> list[dict[str, Any]]:
    if district_id:
        return [p for p in store.prices if p["district_id"] == district_id]
    return store.prices


@app.get("/api/v1/weather/blocks/{geo_id}/current")
def get_weather(geo_id: str) -> dict[str, Any]:
    bulletin = store.weather_bulletins.get(geo_id)
    if not bulletin:
        raise HTTPException(status_code=404, detail={"code": "WX_NOT_FOUND", "message_en": "No bulletin for block."})
    return bulletin


@app.post("/api/v1/grievances")
def create_grievance(
    payload: GrievanceCreate,
    idempotency_key: str | None = Header(default=None, alias="Idempotency-Key"),
) -> dict[str, Any]:
    if not idempotency_key:
        raise HTTPException(status_code=400, detail={"code": "IDEMPOTENCY_REQUIRED", "message_en": "Idempotency-Key header required."})
    if idempotency_key in store.idempotency_keys:
        return store.idempotency_keys[idempotency_key]
    gid = f"G-{len(store.grievances) + 1:02d}"
    record = {
        "id": gid,
        "case_number": f"UU-{payload.district_id}-2026-{len(store.grievances) + 150:04d}",
        "category": payload.category,
        "title": payload.title,
        "district_id": payload.district_id,
        "status": "SUBMITTED",
        "endorsements": 1,
        "timeline": [
            {"event_type": "SUBMITTED", "actor_id": payload.reported_by, "note": "Submitted via PWA", "occurred_at": utc_now()}
        ],
    }
    store.grievances[gid] = record
    store.idempotency_keys[idempotency_key] = record
    return record


@app.websocket("/ws/v1/chat")
async def chat_websocket(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
        while True:
            data = await websocket.receive_json()
            client_msg_id = data.get("client_msg_id") or str(uuid4())
            msg = {
                "id": str(uuid4()),
                "client_msg_id": client_msg_id,
                "conversation_id": data.get("conversation_id", "general"),
                "sender_id": data.get("sender_id", "anonymous"),
                "body": data.get("body", ""),
                "created_at": utc_now(),
                "ack": True,
            }
            store.messages.append(msg)
            await websocket.send_json(msg)
    except WebSocketDisconnect:
        return

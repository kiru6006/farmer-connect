from __future__ import annotations

import re
from typing import Any

from fastapi import APIRouter
from pydantic import BaseModel, Field

from src.core.store import store, utc_now

router = APIRouter(prefix="/api/v1", tags=["r4-ai-livestock"])

PII_PATTERN = re.compile(r"\b(?:\+91[-\s]?)?[6-9]\d{9}\b|\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b")
UNSAFE_DIAGNOSIS_KEYWORDS = (
    "dosage",
    "mg",
    "ml per litre",
    "pesticide mix",
    "inject",
    "antibiotic",
    "diagnose",
    "மருந்து அளவு",
    "பூச்சிக்கொல்லி அளவு",
)

VERIFIED_CORPUS = [
    {
        "id": "CORPUS-SCH-PMKSY",
        "keywords": ("drip", "irrigation", "pmksy", "சொட்டு நீர்", "மானியம்"),
        "answer_en": "PMKSY Micro-Irrigation offers up to 100% subsidy for small/marginal farmers and 75% for others in Tamil Nadu. Confirm eligibility via the deterministic Scheme Matcher.",
        "answer_ta": "PMKSY நுண்ணீர் பாசனத் திட்டம் சிறு/குறு விவசாயிகளுக்கு 100% வரை மானியம் வழங்குகிறது. திட்ட தகுதி சரிபார்ப்பில் உறுதிப்படுத்தவும்.",
        "source_url": "https://www.tnagrisnet.tn.gov.in/",
        "verified_on": "2026-12-01",
    },
    {
        "id": "CORPUS-WX-DAMU",
        "keywords": ("weather", "rain", "damu", "வானிலை", "மழை"),
        "answer_en": "DAMU/TNAU block bulletin forecasts light to moderate rain over Dharmapuri & Krishnagiri in 48 hours. Protect harvested ragi and groundnut lots.",
        "answer_ta": "தருமபுரி & கிருஷ்ணகிரி வட்டாரங்களில் அடுத்த 48 மணி நேரத்தில் லேசான மழைக்கு வாய்ப்பு (DAMU அறிக்கை).",
        "source_url": "https://agritech.tnau.ac.in/",
        "verified_on": "2026-12-08",
    },
]


def _ensure_r4() -> None:
    if not hasattr(store, "livestock"):
        store.livestock = [  # type: ignore[attr-defined]
            {
                "id": "LVS-01",
                "owner_id": "F-004",
                "species": "cattle",
                "breed": "HF Cross / Kangayam",
                "head_count": 4,
                "next_due_date": "2026-12-14",
                "vaccine": "FMD (Foot & Mouth Disease)",
                "insured": True,
            }
        ]
    if not hasattr(store, "vets"):
        store.vets = [  # type: ignore[attr-defined]
            {
                "id": "VET-01",
                "name": "Dr. Aravindhan K., BVSc",
                "block": "Pennagaram",
                "district_id": "TN-DPI",
                "verified_dept": "TN Animal Husbandry Dept",
            },
            {
                "id": "VET-02",
                "name": "Dr. Priya S., BVSc",
                "block": "Hosur",
                "district_id": "TN-KGI",
                "verified_dept": "TN Animal Husbandry Dept",
            },
        ]


class AiAskInput(BaseModel):
    query: str = Field(..., min_length=2, max_length=500)
    lang: str = "ta"


class LivestockCreate(BaseModel):
    owner_id: str
    species: str
    breed: str
    head_count: int = Field(ge=1)
    next_due_date: str
    vaccine: str = "FMD"
    insured: bool = False


@router.post("/ai/ask")
def ask_grounded_ai(payload: AiAskInput) -> dict[str, Any]:
    pii_redacted = bool(PII_PATTERN.search(payload.query))
    sanitized = PII_PATTERN.sub("[REDACTED_PII]", payload.query)
    q_lower = sanitized.lower()

    # Guardrail 1: Hard refusal on pesticide dosage / veterinary diagnosis
    if any(k in q_lower for k in UNSAFE_DIAGNOSIS_KEYWORDS):
        return {
            "sanitized_query": sanitized,
            "pii_redacted": pii_redacted,
            "refused": True,
            "refusal_reason": "SAFETY_GUARDRAIL_EXPERT_REFERRAL",
            "answer_en": "Refused: Uzhavar AI cannot prescribe pesticide dosages or veterinary diagnoses. Please consult a verified KVK agronomist or Block Veterinary Officer.",
            "answer_ta": "மறுக்கப்பட்டது: உழவர் AI பூச்சிக்கொல்லி அளவு அல்லது கால்நடை மருத்துவ சிகிச்சை பரிந்துரைக்காது. வட்டார கால்நடை மருத்துவர் அல்லது KVK நிபுணரை அணுகவும்.",
            "citations": [],
            "evaluated_at": utc_now(),
        }

    # Guardrail 2: Verified corpus retrieval only
    for doc in VERIFIED_CORPUS:
        if any(k in q_lower for k in doc["keywords"]):
            return {
                "sanitized_query": sanitized,
                "pii_redacted": pii_redacted,
                "refused": False,
                "answer_en": doc["answer_en"],
                "answer_ta": doc["answer_ta"],
                "citations": [{"id": doc["id"], "source_url": doc["source_url"], "verified_on": doc["verified_on"]}],
                "evaluated_at": utc_now(),
            }

    # Guardrail 3: Out-of-corpus refusal (no hallucination)
    return {
        "sanitized_query": sanitized,
        "pii_redacted": pii_redacted,
        "refused": True,
        "refusal_reason": "OUT_OF_VERIFIED_CORPUS",
        "answer_en": "Not found in verified agricultural corpus. Please contact your Block Agriculture Office.",
        "answer_ta": "சரிபார்க்கப்பட்ட வேளாண் ஆவணங்களில் தகவல் இல்லை. வட்டார வேளாண் அலுவலகத்தை அணுகவும்.",
        "citations": [],
        "evaluated_at": utc_now(),
    }


@router.get("/livestock")
def list_livestock() -> list[dict[str, Any]]:
    _ensure_r4()
    return store.livestock  # type: ignore[attr-defined]


@router.post("/livestock")
def add_livestock(payload: LivestockCreate) -> dict[str, Any]:
    _ensure_r4()
    rec = {"id": f"LVS-{len(store.livestock) + 1:02d}", **payload.model_dump()}  # type: ignore[attr-defined]
    store.livestock.append(rec)  # type: ignore[attr-defined]
    return rec


@router.get("/vets")
def list_vets(district_id: str | None = None) -> list[dict[str, Any]]:
    _ensure_r4()
    items = store.vets  # type: ignore[attr-defined]
    if district_id:
        return [v for v in items if v["district_id"] == district_id]
    return items

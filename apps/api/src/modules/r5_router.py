from __future__ import annotations

from typing import Any

from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/api/v1", tags=["r5-multi-state"])

STATE_CONFIGS: dict[str, dict[str, Any]] = {
    "TN": {
        "state_code": "TN",
        "lgd_code": "33",
        "name_en": "Tamil Nadu",
        "native_name": "தமிழ்நாடு",
        "default_lang": "ta",
        "supported_langs": ["ta", "en"],
        "status": "ACTIVE_PILOT",
        "pilot_districts": ["Dharmapuri", "Krishnagiri"],
        "scheme_portal": "https://www.tnagrisnet.tn.gov.in/",
    },
    "KA": {
        "state_code": "KA",
        "lgd_code": "29",
        "name_en": "Karnataka",
        "native_name": "ಕರ್ನಾಟಕ",
        "default_lang": "kn",
        "supported_langs": ["kn", "en"],
        "status": "CONFIG_READY",
        "pilot_districts": ["Kolar", "Chikkaballapur"],
        "scheme_portal": "https://raitamitra.karnataka.gov.in/",
    },
    "AP": {
        "state_code": "AP",
        "lgd_code": "28",
        "name_en": "Andhra Pradesh",
        "native_name": "ఆంధ్రప్రదేశ్",
        "default_lang": "te",
        "supported_langs": ["te", "en"],
        "status": "CONFIG_READY",
        "pilot_districts": ["Chittoor", "Anantapur"],
        "scheme_portal": "https://apagrisnet.gov.in/",
    },
    "TS": {
        "state_code": "TS",
        "lgd_code": "36",
        "name_en": "Telangana",
        "native_name": "తెలంగాణ",
        "default_lang": "te",
        "supported_langs": ["te", "en"],
        "status": "CONFIG_READY",
        "pilot_districts": ["Nalgonda", "Warangal"],
        "scheme_portal": "https://agri.telangana.gov.in/",
    },
}


@router.get("/states")
def list_states() -> list[dict[str, Any]]:
    return list(STATE_CONFIGS.values())


@router.get("/states/{state_code}/config")
def get_state_config(state_code: str) -> dict[str, Any]:
    cfg = STATE_CONFIGS.get(state_code.upper())
    if not cfg:
        raise HTTPException(status_code=404, detail={"code": "STATE_NOT_FOUND", "message_en": "State config not found."})
    return cfg

from __future__ import annotations

from datetime import datetime, timezone
from hashlib import sha256
from typing import Any
from uuid import uuid4


def utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def hash_phone(phone: str) -> str:
    return sha256(f"tn-ifn-hmac:{phone.strip()}".encode("utf-8")).hexdigest()


class PilotMemoryStore:
    """In-memory modular monolith store mirroring PostgreSQL schemas for R1–R5 API & tests."""

    def __init__(self) -> None:
        self.reset()

    def reset(self) -> None:
        self.otp_requests: dict[str, dict[str, Any]] = {}
        self.consents: list[dict[str, Any]] = []
        self.audit_logs: list[dict[str, Any]] = []
        self.idempotency_keys: dict[str, dict[str, Any]] = {}

        self.geo_units: list[dict[str, Any]] = [
            {"id": "TN", "state_code": "TN", "level": "STATE", "lgd_code": "33", "name_en": "Tamil Nadu", "name_ta": "தமிழ்நாடு", "parent_id": None, "enabled_for_pilot": True},
            {"id": "TN-DPI", "state_code": "TN", "level": "DISTRICT", "lgd_code": "588", "name_en": "Dharmapuri", "name_ta": "தருமபுரி", "parent_id": "TN", "enabled_for_pilot": True},
            {"id": "TN-KGI", "state_code": "TN", "level": "DISTRICT", "lgd_code": "589", "name_en": "Krishnagiri", "name_ta": "கிருஷ்ணகிரி", "parent_id": "TN", "enabled_for_pilot": True},
            {"id": "TN-DPI-PEN", "state_code": "TN", "level": "BLOCK", "lgd_code": "58801", "name_en": "Pennagaram", "name_ta": "பென்னாகரம்", "parent_id": "TN-DPI", "enabled_for_pilot": True},
            {"id": "TN-DPI-PAL", "state_code": "TN", "level": "BLOCK", "lgd_code": "58802", "name_en": "Palacode", "name_ta": "பாலக்கோடு", "parent_id": "TN-DPI", "enabled_for_pilot": True},
            {"id": "TN-KGI-KVP", "state_code": "TN", "level": "BLOCK", "lgd_code": "58901", "name_en": "Kaveripattinam", "name_ta": "காவேரிப்பட்டினம்", "parent_id": "TN-KGI", "enabled_for_pilot": True},
        ]

        self.farmers: list[dict[str, Any]] = [
            {
                "id": "F-001",
                "display_name": "Muruganandam K.",
                "display_name_ta": "முருகானந்தம் க.",
                "district_id": "TN-DPI",
                "block_id": "TN-DPI-PEN",
                "farmer_category": "small",
                "crops": ["Mango", "Finger Millet", "Groundnut"],
                "verification_level": 2,
                "contact_visibility": "PRIVATE",
            },
            {
                "id": "F-002",
                "display_name": "Selvi M.",
                "display_name_ta": "செல்வி ம.",
                "district_id": "TN-DPI",
                "block_id": "TN-DPI-PAL",
                "farmer_category": "shg",
                "crops": ["Tomato", "Jasmine"],
                "verification_level": 2,
                "contact_visibility": "PRIVATE",
            },
            {
                "id": "F-003",
                "display_name": "Ramesh S.",
                "display_name_ta": "ரமேஷ் சி.",
                "district_id": "TN-KGI",
                "block_id": "TN-KGI-KVP",
                "farmer_category": "medium",
                "crops": ["Mango", "Coconut", "Paddy"],
                "verification_level": 3,
                "contact_visibility": "PRIVATE",
            },
        ]

        self.schemes: dict[str, dict[str, Any]] = {
            "TN-PMKSY-MI": {
                "scheme_code": "TN-PMKSY-MI",
                "version_number": 1,
                "state_code": "TN",
                "name_en": "PMKSY Micro-Irrigation Subsidy (Tamil Nadu)",
                "name_ta": "பிரதம மந்திரி நுண்ணீர் பாசனத் திட்டம்",
                "source_url": "https://www.tnagrisnet.tn.gov.in/",
                "verified_on": "2026-12-01",
                "edited_by": "editor-01",
                "verified_by": "verifier-04",
                "publication_status": "PUBLISHED",
                "rules": [
                    {"field": "land_band", "allowed": ["under_2.5", "2.5_to_5", "above_5"], "reason": "Requires cultivable land holding"},
                    {"field": "water_source", "allowed": ["borewell", "canal", "drip"], "reason": "Requires assured water source"},
                ],
            },
            "TN-PMFBY-RABI": {
                "scheme_code": "TN-PMFBY-RABI",
                "version_number": 1,
                "state_code": "TN",
                "name_en": "Pradhan Mantri Fasal Bima Yojana (Crop Insurance)",
                "name_ta": "பயிர் காப்பீட்டுத் திட்டம் (PMFBY)",
                "source_url": "https://pmfby.gov.in/",
                "verified_on": "2026-12-03",
                "edited_by": "editor-01",
                "verified_by": "verifier-02",
                "publication_status": "PUBLISHED",
                "rules": [
                    {"field": "farmer_category", "allowed": ["marginal", "small", "medium", "tenant", "shg"], "reason": "Open to owners, SHGs, and tenant farmers"},
                ],
            },
        }

        self.prices: list[dict[str, Any]] = [
            {
                "id": "P-01",
                "commodity": "Tomato (Hybrid)",
                "market": "Palacode Regulated Market",
                "district_id": "TN-DPI",
                "min_inr": 1800,
                "modal_inr": 2350,
                "max_inr": 2800,
                "unit": "INR/Quintal",
                "arrival_date": "2026-12-07",
                "source": "AGMARKNET (Demo Sample)",
            },
            {
                "id": "P-02",
                "commodity": "Finger Millet (Ragi)",
                "market": "Dharmapuri Regulated Market",
                "district_id": "TN-DPI",
                "min_inr": 3400,
                "modal_inr": 3750,
                "max_inr": 4100,
                "unit": "INR/Quintal",
                "arrival_date": "2026-12-07",
                "source": "AGMARKNET (Demo Sample)",
            },
        ]

        self.weather_bulletins: dict[str, dict[str, Any]] = {
            "TN-DPI-PEN": {
                "geo_id": "TN-DPI-PEN",
                "issuer": "TNAU / DAMU",
                "issued_at": "2026-12-08T00:00:00Z",
                "summary_en": "Light to moderate rain expected over Pennagaram block in next 48 hours. Protect harvested millet.",
                "summary_ta": "பென்னாகரம் வட்டாரத்தில் அடுத்த 48 மணி நேரத்தில் லேசான மழைக்கு வாய்ப்பு. அறுவடை செய்த ராகியை பாதுகாக்கவும்.",
            }
        }

        self.messages: list[dict[str, Any]] = []
        self.grievances: dict[str, dict[str, Any]] = {
            "G-01": {
                "id": "G-01",
                "case_number": "UU-DPI-2026-0142",
                "category": "Agricultural Electricity",
                "title": "Pennagaram Ag-Feeder Transformer Fault",
                "district_id": "TN-DPI",
                "status": "PETITION_READY",
                "endorsements": 42,
                "timeline": [
                    {"event_type": "SUBMITTED", "actor_id": "F-001", "note": "Initial report with feeder photo", "occurred_at": "2026-12-05T06:00:00Z"},
                    {"event_type": "PETITION_READY", "actor_id": "MOD-01", "note": "Petition PDF prepared for TANGEDCO", "occurred_at": "2026-12-07T10:30:00Z"},
                ],
            }
        }

    def record_audit(self, actor_id: str, action: str, entity_type: str, entity_id: str, reason: str = "") -> dict[str, Any]:
        entry = {
            "id": str(uuid4()),
            "actor_id": actor_id,
            "action": action,
            "entity_type": entity_type,
            "entity_id": entity_id,
            "reason": reason,
            "created_at": utc_now(),
        }
        self.audit_logs.append(entry)
        return entry


store = PilotMemoryStore()

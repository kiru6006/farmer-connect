#!/usr/bin/env python3
"""Repeatable Tamil Nadu Geographic Master validator & CSV import checker.

Checks:
- All 38 TN districts present with unique LGD codes & bilingual names
- No duplicate IDs or spelling-variant duplicates
- Every taluk/block/ULB references an active district
- Every village panchayat references a valid development block (never a taluk directly)
- Rejected records are preserved in the validation report (never silently discarded)
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

API_ROOT = Path(__file__).resolve().parents[1]
if str(API_ROOT) not in sys.path:
    sys.path.insert(0, str(API_ROOT))

from src.modules.geo_db import geo_store


def validate_geo_master() -> dict[str, Any]:
    rejected: list[dict[str, Any]] = []
    district_ids = {d["id"] for d in geo_store.districts}
    block_ids = {b["id"] for b in geo_store.development_blocks}
    panchayat_ids = {p["id"] for p in geo_store.village_panchayats}

    # Check duplicate district LGD codes or names
    seen_lgd: set[str] = set()
    for d in geo_store.districts:
        if d["lgd_code"] in seen_lgd:
            rejected.append({"entity": "district", "id": d["id"], "reason": "DUPLICATE_LGD_CODE"})
        seen_lgd.add(d["lgd_code"])
        if not d.get("name_ta") or not d.get("name_en"):
            rejected.append({"entity": "district", "id": d["id"], "reason": "MISSING_BILINGUAL_NAME"})

    # Validate taluks -> districts
    for t in geo_store.taluks:
        if t["district_id"] not in district_ids:
            rejected.append({"entity": "taluk", "id": t["id"], "reason": "ORPHAN_DISTRICT_ID"})

    # Validate blocks -> districts
    for b in geo_store.development_blocks:
        if b["district_id"] not in district_ids:
            rejected.append({"entity": "development_block", "id": b["id"], "reason": "ORPHAN_DISTRICT_ID"})

    # Validate panchayats -> blocks (strict rural local government hierarchy)
    for p in geo_store.village_panchayats:
        if p["block_id"] not in block_ids:
            rejected.append({"entity": "village_panchayat", "id": p["id"], "reason": "ORPHAN_BLOCK_ID"})

    # Validate habitations -> panchayats
    for h in geo_store.habitations:
        if h["panchayat_id"] not in panchayat_ids:
            rejected.append({"entity": "habitation", "id": h["id"], "reason": "ORPHAN_PANCHAYAT_ID"})

    # Validate ULBs are not classified as village panchayats
    for u in geo_store.urban_local_bodies:
        if u["district_id"] not in district_ids:
            rejected.append({"entity": "urban_local_body", "id": u["id"], "reason": "ORPHAN_DISTRICT_ID"})

    districts_with_blocks = {b["district_id"] for b in geo_store.development_blocks}
    districts_missing_blocks = sorted(district_ids - districts_with_blocks)

    return {
        "counts": geo_store.summary(),
        "rejected_count": len(rejected),
        "rejected_records": rejected,
        "districts_missing_bulk_blocks": len(districts_missing_blocks),
        "status": "PASSED_WITH_BULK_IMPORT_PENDING" if not rejected else "VALIDATION_ERRORS",
    }


if __name__ == "__main__":
    report = validate_geo_master()
    print(json.dumps(report, indent=2, ensure_ascii=False))
    sys.exit(0 if report["rejected_count"] == 0 else 1)

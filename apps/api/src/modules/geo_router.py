from __future__ import annotations

from typing import Any

from fastapi import APIRouter, HTTPException, Query

from src.modules.geo_db import geo_store

router = APIRouter(prefix="/api/v1/geo", tags=["TN Geographic Master"])


@router.get("/districts")
def list_districts() -> list[dict[str, Any]]:
    return geo_store.districts


@router.get("/taluks")
def list_taluks(district_id: str | None = None) -> list[dict[str, Any]]:
    if district_id:
        return [t for t in geo_store.taluks if t["district_id"] == district_id]
    return geo_store.taluks


@router.get("/blocks")
def list_development_blocks(district_id: str | None = None) -> list[dict[str, Any]]:
    if district_id:
        return [b for b in geo_store.development_blocks if b["district_id"] == district_id]
    return geo_store.development_blocks


@router.get("/panchayats")
def list_village_panchayats(
    district_id: str | None = None,
    block_id: str | None = None,
) -> list[dict[str, Any]]:
    items = geo_store.village_panchayats
    if district_id:
        items = [p for p in items if p["district_id"] == district_id]
    if block_id:
        items = [p for p in items if p["block_id"] == block_id]
    return items


@router.get("/habitations")
def list_habitations(panchayat_id: str | None = None) -> list[dict[str, Any]]:
    if panchayat_id:
        return [h for h in geo_store.habitations if h["panchayat_id"] == panchayat_id]
    return geo_store.habitations


@router.get("/urban-local-bodies")
def list_urban_local_bodies(district_id: str | None = None) -> list[dict[str, Any]]:
    if district_id:
        return [u for u in geo_store.urban_local_bodies if u["district_id"] == district_id]
    return geo_store.urban_local_bodies


@router.get("/search")
def search_locations(
    q: str = Query(..., min_length=1),
    limit: int = Query(default=20, ge=1, le=50),
) -> list[dict[str, Any]]:
    return geo_store.search(q, limit=limit)


@router.get("/panchayats/{panchayat_id}/resolve")
def resolve_panchayat_parents(panchayat_id: str) -> dict[str, Any]:
    vp = next((p for p in geo_store.village_panchayats if p["id"] == panchayat_id), None)
    if not vp:
        raise HTTPException(status_code=404, detail={"code": "GEO_NOT_FOUND", "message_en": "Village Panchayat not found."})
    block = next((b for b in geo_store.development_blocks if b["id"] == vp["block_id"]), None)
    district = next((d for d in geo_store.districts if d["id"] == vp["district_id"]), None)
    validated_mapping = next((m for m in geo_store.mappings if m.get("panchayat_id") == panchayat_id and m.get("verified")), None)
    return {
        "panchayat": vp,
        "development_block": block,
        "district": district,
        "validated_taluk_mapping": validated_mapping,
    }


@router.get("/admin/completeness")
def admin_completeness_summary() -> dict[str, Any]:
    return geo_store.summary()

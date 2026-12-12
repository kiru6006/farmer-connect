#!/usr/bin/env python3
"""Extract & categorize Tamil Nadu LGD data from india-village-finder/tamil_nadu.

Produces:
  1. apps/web/public/data/tn-geo/summary.json          (38 districts + 317 taluks + category counts)
  2. apps/web/public/data/tn-geo/districts/<code>.json (38 lazy-loaded per-district categorized village files)
  3. apps/api/data/geographic/processed/tn_lgd_categorized_summary.json (shared backend source)
  4. docs/TN_LGD_CATEGORIZED_DIRECTORY.md              (human-readable category index across all 38 districts)
"""

from __future__ import annotations

import collections
import csv
import json
import re
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[3]
SRC_DIR = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/india-village-finder/tamil_nadu")

WEB_OUT = REPO_ROOT / "apps" / "web" / "public" / "data" / "tn-geo"
WEB_DIST_OUT = WEB_OUT / "districts"
API_OUT = REPO_ROOT / "apps" / "api" / "data" / "geographic" / "processed"
DOC_OUT = REPO_ROOT / "docs" / "TN_LGD_CATEGORIZED_DIRECTORY.md"

# Curated official Tamil district names (overrides machine-transliterated names like கொயிம்பேட்டோர்)
OFFICIAL_DISTRICT_TA: dict[str, str] = {
    "610": "அரியலூர்",
    "730": "செங்கல்பட்டு",
    "568": "சென்னை",
    "569": "கோயம்புத்தூர்",
    "570": "கடலூர்",
    "571": "தருமபுரி",
    "572": "திண்டுக்கல்",
    "573": "ஈரோடு",
    "729": "கள்ளக்குறிச்சி",
    "574": "காஞ்சிபுரம்",
    "575": "கன்னியாகுமரி",
    "576": "கரூர்",
    "577": "கிருஷ்ணகிரி",
    "578": "மதுரை",
    "737": "மயிலாடுதுறை",
    "579": "நாகப்பட்டினம்",
    "580": "நாமக்கல்",
    "581": "நீலகிரி",
    "582": "பெரம்பலூர்",
    "583": "புதுக்கோட்டை",
    "584": "ராமநாதபுரம்",
    "731": "ராணிப்பேட்டை",
    "585": "சேலம்",
    "586": "சிவகங்கை",
    "733": "தென்காசி",
    "587": "தஞ்சாவூர்",
    "588": "தேனி",
    "594": "தூத்துக்குடி",
    "591": "திருச்சிராப்பள்ளி",
    "592": "திருநெல்வேலி",
    "732": "திருப்பத்தூர்",
    "634": "திருப்பூர்",
    "589": "திருவள்ளூர்",
    "590": "திருவண்ணாமலை",
    "593": "திருவாரூர்",
    "595": "வேலூர்",
    "596": "விழுப்புரம்",
    "597": "விருதுநகர்",
}

URBAN_RE = re.compile(
    r"\((ct|tp|m|og|town|municipal|municipality|corp|cantonment)\)|\btown\s+panchayat\b|\bmunicipality\b|\bcorporation\b",
    re.IGNORECASE,
)
FOREST_RE = re.compile(
    r"\(\s*r\.?\s*f\.?\s*\)|\br\.?\s*f\.?\b|\breserve[d]?\s+forest\b",
    re.IGNORECASE,
)


def classify_locality(name: str) -> str:
    if FOREST_RE.search(name):
        return "reserved_forest"
    if URBAN_RE.search(name):
        return "town_panchayat_urban"
    return "village_panchayat"


def main() -> None:
    csv_path = SRC_DIR / "data" / "tamil_nadu_villages.csv"
    native_path = SRC_DIR / "web" / "data" / "regions_native.json"
    coords_path = SRC_DIR / "data" / "coords_master.json"
    meta_path = SRC_DIR / "web" / "data" / "meta.json"

    if not csv_path.exists():
        raise FileNotFoundError(f"Missing source CSV: {csv_path}")

    regions_native = json.loads(native_path.read_text(encoding="utf-8"))
    coords_master: dict[str, list[float]] = json.loads(coords_path.read_text(encoding="utf-8"))
    meta = json.loads(meta_path.read_text(encoding="utf-8"))

    mandals_ta: dict[str, str] = regions_native.get("mandals", {})
    districts_ta_raw: dict[str, str] = regions_native.get("districts", {})

    districts_map: dict[str, dict[str, Any]] = {}
    taluks_map: dict[tuple[str, str], dict[str, Any]] = {}
    per_district_items: dict[str, dict[str, list[list[Any]]]] = collections.defaultdict(
        lambda: {"village_panchayat": [], "town_panchayat_urban": [], "reserved_forest": []}
    )
    totals = collections.Counter()

    with csv_path.open("r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            d_code = row["District Code"].strip()
            d_name = row["District"].strip()
            t_code = row["Mandal Code"].strip()
            t_name = row["Mandal"].strip()
            v_code = row["Village Code"].strip()
            v_name = row["Village"].strip()
            v_ta = row["Village (Native)"].strip()
            pincode = row["Pincode"].strip()

            cat = classify_locality(v_name)
            totals[cat] += 1

            if d_code not in districts_map:
                districts_map[d_code] = {
                    "code": d_code,
                    "nameEn": d_name,
                    "nameTa": OFFICIAL_DISTRICT_TA.get(d_code, districts_ta_raw.get(d_code, d_name)),
                    "talukCount": 0,
                    "counts": {"village_panchayat": 0, "town_panchayat_urban": 0, "reserved_forest": 0},
                }
            districts_map[d_code]["counts"][cat] += 1

            tk = (d_code, t_code)
            if tk not in taluks_map:
                taluks_map[tk] = {
                    "code": t_code,
                    "districtCode": d_code,
                    "nameEn": t_name,
                    "nameTa": mandals_ta.get(t_code, t_name),
                    "counts": {"village_panchayat": 0, "town_panchayat_urban": 0, "reserved_forest": 0},
                }
                districts_map[d_code]["talukCount"] += 1
            taluks_map[tk]["counts"][cat] += 1

            # Compact tuple: [villageCode, talukCode, nameEn, nameTa, pincode, lat?, lng?]
            pt = coords_master.get(v_code)
            entry: list[Any] = [v_code, t_code, v_name, v_ta, pincode]
            if pt and len(pt) == 2:
                entry.extend([round(pt[0], 4), round(pt[1], 4)])
            per_district_items[d_code][cat].append(entry)

    districts_list = sorted(districts_map.values(), key=lambda x: x["nameEn"])
    taluks_list = sorted(taluks_map.values(), key=lambda x: (x["districtCode"], x["nameEn"]))

    summary = {
        "source": meta.get("source", "Local Government Directory (lgdirectory.gov.in)"),
        "sourceDate": meta.get("source_date", "25Sep2026"),
        "originRepo": "https://github.com/mchittineni/india-village-finder/tree/main/tamil_nadu",
        "counts": {
            "districts": len(districts_list),
            "taluks": len(taluks_list),
            "totalLocalities": sum(totals.values()),
            "village_panchayat": totals["village_panchayat"],
            "town_panchayat_urban": totals["town_panchayat_urban"],
            "reserved_forest": totals["reserved_forest"],
        },
        "districts": districts_list,
        "taluks": taluks_list,
    }

    WEB_DIST_OUT.mkdir(parents=True, exist_ok=True)
    API_OUT.mkdir(parents=True, exist_ok=True)

    (WEB_OUT / "summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    (API_OUT / "tn_lgd_categorized_summary.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    for d in districts_list:
        d_code = d["code"]
        d_taluks = [t for t in taluks_list if t["districtCode"] == d_code]
        payload = {
            "district": d,
            "taluks": d_taluks,
            "categories": per_district_items[d_code],
        }
        (WEB_DIST_OUT / f"{d_code}.json").write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
        )

    # Generate human-readable Markdown categorized directory
    md_lines = [
        "# Tamil Nadu Categorized Geographic Directory (LGD)",
        "",
        f"- **Source:** {summary['source']} (`{summary['sourceDate']}`)",
        f"- **Origin Dataset:** {summary['originRepo']}",
        f"- **Total Districts:** {summary['counts']['districts']}",
        f"- **Total Taluks:** {summary['counts']['taluks']}",
        f"- **Total Localities:** {summary['counts']['totalLocalities']:,}",
        f"  - **Village / Panchayat (Rural):** {summary['counts']['village_panchayat']:,}",
        f"  - **Town Panchayat / Census Town / Urban:** {summary['counts']['town_panchayat_urban']:,}",
        f"  - **Reserved Forest / Hill Tracts:** {summary['counts']['reserved_forest']:,}",
        "",
        "## District-Wise Categorized Breakdown (All 38 Districts)",
        "",
        "| LGD Code | District (English) | District (Tamil) | Taluks | Village / Rural | Town / Urban | Reserved Forest |",
        "|---|---|---|---:|---:|---:|---:|",
    ]
    for d in districts_list:
        c = d["counts"]
        md_lines.append(
            f"| `{d['code']}` | {d['nameEn']} | {d['nameTa']} | {d['talukCount']} | {c['village_panchayat']} | {c['town_panchayat_urban']} | {c['reserved_forest']} |"
        )

    md_lines.extend(["", "## Taluk Directory by District (All 317 Taluks)", ""])
    for d in districts_list:
        d_taluks = [t for t in taluks_list if t["districtCode"] == d["code"]]
        taluk_names = ", ".join(f"{t['nameEn']} (`{t['code']}`)" for t in d_taluks)
        md_lines.append(f"- **{d['nameEn']} ({d['nameTa']}) [{len(d_taluks)}]:** {taluk_names}")

    DOC_OUT.write_text("\n".join(md_lines) + "\n", encoding="utf-8")
    print(json.dumps(summary["counts"], indent=2))


if __name__ == "__main__":
    main()

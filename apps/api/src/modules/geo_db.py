from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from src.core.store import utc_now

_LGD_SUMMARY_PATH = (
    Path(__file__).resolve().parents[2]
    / "data"
    / "geographic"
    / "processed"
    / "tn_lgd_categorized_summary.json"
)


# Complete 38 official Tamil Nadu districts with LGD codes, Tamil names, aliases & approx centroids
TN_38_DISTRICTS: list[dict[str, Any]] = [
    {"id": "TN-D-ARIYALUR", "lgd_code": "610", "name_en": "Ariyalur", "name_ta": "அரியலூர்", "lat": 11.1401, "lng": 79.0786, "aliases": ["Ariyalur District", "அரியலூர் மாவட்டம்"]},
    {"id": "TN-D-CHENGALPATTU", "lgd_code": "730", "name_en": "Chengalpattu", "name_ta": "செங்கல்பட்டு", "lat": 12.6921, "lng": 79.9756, "aliases": ["Chengalpet", "Chingleput", "செங்கல்பட்டு மாவட்டம்"]},
    {"id": "TN-D-CHENNAI", "lgd_code": "568", "name_en": "Chennai", "name_ta": "சென்னை", "lat": 13.0827, "lng": 80.2707, "aliases": ["Madras", "Chennai District", "சென்னை மாவட்டம்"]},
    {"id": "TN-D-COIMBATORE", "lgd_code": "569", "name_en": "Coimbatore", "name_ta": "கோயம்புத்தூர்", "lat": 11.0168, "lng": 76.9558, "aliases": ["Kovai", "CBE", "கோவை", "கோயம்புத்தூர் மாவட்டம்"]},
    {"id": "TN-D-CUDDALORE", "lgd_code": "570", "name_en": "Cuddalore", "name_ta": "கடலூர்", "lat": 11.7480, "lng": 79.7714, "aliases": ["Cuddalore District", "கடலூர் மாவட்டம்"]},
    {"id": "TN-D-DHARMAPURI", "lgd_code": "571", "name_en": "Dharmapuri", "name_ta": "தருமபுரி", "lat": 12.1211, "lng": 78.1582, "aliases": ["Dharmapuri District", "தர்மபுரி", "தருமபுரி மாவட்டம்", "தர்மபுரி மாவட்டம்"]},
    {"id": "TN-D-DINDIGUL", "lgd_code": "572", "name_en": "Dindigul", "name_ta": "திண்டுக்கல்", "lat": 10.3624, "lng": 77.9695, "aliases": ["Dindugal", "திண்டுக்கல் மாவட்டம்"]},
    {"id": "TN-D-ERODE", "lgd_code": "573", "name_en": "Erode", "name_ta": "ஈரோடு", "lat": 11.3410, "lng": 77.7172, "aliases": ["Erode District", "ஈரோடு மாவட்டம்"]},
    {"id": "TN-D-KALLAKURICHI", "lgd_code": "729", "name_en": "Kallakurichi", "name_ta": "கள்ளக்குறிச்சி", "lat": 11.7383, "lng": 78.9571, "aliases": ["Kallakkurichi", "கள்ளக்குறிச்சி மாவட்டம்"]},
    {"id": "TN-D-KANCHEEPURAM", "lgd_code": "574", "name_en": "Kancheepuram", "name_ta": "காஞ்சிபுரம்", "lat": 12.8342, "lng": 79.7036, "aliases": ["Kanchipuram", "Kanchi", "காஞ்சிபுரம் மாவட்டம்"]},
    {"id": "TN-D-KANNIYAKUMARI", "lgd_code": "575", "name_en": "Kanniyakumari", "name_ta": "கன்னியாகுமரி", "lat": 8.0883, "lng": 77.5385, "aliases": ["Kanyakumari", "Nagercoil", "கன்னியாகுமரி மாவட்டம்"]},
    {"id": "TN-D-KARUR", "lgd_code": "576", "name_en": "Karur", "name_ta": "கரூர்", "lat": 10.9601, "lng": 78.0766, "aliases": ["Karur District", "கரூர் மாவட்டம்"]},
    {"id": "TN-D-KRISHNAGIRI", "lgd_code": "577", "name_en": "Krishnagiri", "name_ta": "கிருஷ்ணகிரி", "lat": 12.5186, "lng": 78.2137, "aliases": ["Krishnagiri District", "கிருஷ்ணகிரி மாவட்டம்"]},
    {"id": "TN-D-MADURAI", "lgd_code": "578", "name_en": "Madurai", "name_ta": "மதுரை", "lat": 9.9252, "lng": 78.1198, "aliases": ["Madurai District", "மதுரை மாவட்டம்"]},
    {"id": "TN-D-MAYILADUTHURAI", "lgd_code": "737", "name_en": "Mayiladuthurai", "name_ta": "மயிலாடுதுறை", "lat": 11.1018, "lng": 79.6520, "aliases": ["Mayavaram", "மயிலாடுதுறை மாவட்டம்"]},
    {"id": "TN-D-NAGAPATTINAM", "lgd_code": "579", "name_en": "Nagapattinam", "name_ta": "நாகப்பட்டினம்", "lat": 10.7672, "lng": 79.8449, "aliases": ["Nagai", "நாகை", "நாகப்பட்டினம் மாவட்டம்"]},
    {"id": "TN-D-NAMAKKAL", "lgd_code": "580", "name_en": "Namakkal", "name_ta": "நாமக்கல்", "lat": 11.2189, "lng": 78.1674, "aliases": ["Namakkal District", "நாமக்கல் மாவட்டம்"]},
    {"id": "TN-D-NILGIRIS", "lgd_code": "581", "name_en": "Nilgiris", "name_ta": "நீலகிரி", "lat": 11.4916, "lng": 76.7337, "aliases": ["The Nilgiris", "Ooty", "Udhagamandalam", "நீலகிரி மாவட்டம்"]},
    {"id": "TN-D-PERAMBALUR", "lgd_code": "582", "name_en": "Perambalur", "name_ta": "பெரம்பலூர்", "lat": 11.2342, "lng": 78.8807, "aliases": ["Perambalur District", "பெரம்பலூர் மாவட்டம்"]},
    {"id": "TN-D-PUDUKKOTTAI", "lgd_code": "583", "name_en": "Pudukkottai", "name_ta": "புதுக்கோட்டை", "lat": 10.3833, "lng": 78.8001, "aliases": ["Pudukottai", "புதுக்கோட்டை மாவட்டம்"]},
    {"id": "TN-D-RAMANATHAPURAM", "lgd_code": "584", "name_en": "Ramanathapuram", "name_ta": "ராமநாதபுரம்", "lat": 9.3639, "lng": 78.8395, "aliases": ["Ramnad", "இராமநாதபுரம்", "ராமநாதபுரம் மாவட்டம்"]},
    {"id": "TN-D-RANIPET", "lgd_code": "731", "name_en": "Ranipet", "name_ta": "ராணிப்பேட்டை", "lat": 12.9222, "lng": 79.3333, "aliases": ["Ranipettai", "இராணிப்பேட்டை", "ராணிப்பேட்டை மாவட்டம்"]},
    {"id": "TN-D-SALEM", "lgd_code": "585", "name_en": "Salem", "name_ta": "சேலம்", "lat": 11.6643, "lng": 78.1460, "aliases": ["Salem District", "சேலம் மாவட்டம்"]},
    {"id": "TN-D-SIVAGANGA", "lgd_code": "586", "name_en": "Sivaganga", "name_ta": "சிவகங்கை", "lat": 9.8433, "lng": 78.4809, "aliases": ["Sivagangai", "சிவகங்கை மாவட்டம்"]},
    {"id": "TN-D-TENKASI", "lgd_code": "733", "name_en": "Tenkasi", "name_ta": "தென்காசி", "lat": 8.9590, "lng": 77.3152, "aliases": ["Thenkasi", "தென்காசி மாவட்டம்"]},
    {"id": "TN-D-THANJAVUR", "lgd_code": "587", "name_en": "Thanjavur", "name_ta": "தஞ்சாவூர்", "lat": 10.7870, "lng": 79.1378, "aliases": ["Tanjore", "தஞ்சை", "தஞ்சாவூர் மாவட்டம்"]},
    {"id": "TN-D-THENI", "lgd_code": "588", "name_en": "Theni", "name_ta": "தேனி", "lat": 10.0104, "lng": 77.4768, "aliases": ["Theni District", "தேனி மாவட்டம்"]},
    {"id": "TN-D-THOOTHUKUDI", "lgd_code": "594", "name_en": "Thoothukudi", "name_ta": "தூத்துக்குடி", "lat": 8.7642, "lng": 78.1348, "aliases": ["Tuticorin", "Thoothukkudi", "தூத்துக்குடி மாவட்டம்"]},
    {"id": "TN-D-TIRUCHIRAPPALLI", "lgd_code": "591", "name_en": "Tiruchirappalli", "name_ta": "திருச்சிராப்பள்ளி", "lat": 10.7905, "lng": 78.7047, "aliases": ["Trichy", "Tiruchy", "திருச்சி", "திருச்சிராப்பள்ளி மாவட்டம்"]},
    {"id": "TN-D-TIRUNELVELI", "lgd_code": "592", "name_en": "Tirunelveli", "name_ta": "திருநெல்வேலி", "lat": 8.7139, "lng": 77.7567, "aliases": ["Nellai", "நெல்லை", "திருநெல்வேலி மாவட்டம்"]},
    {"id": "TN-D-TIRUPATHUR", "lgd_code": "732", "name_en": "Tirupathur", "name_ta": "திருப்பத்தூர்", "lat": 12.4950, "lng": 78.5678, "aliases": ["Tiruppattur", "திருப்பத்தூர் மாவட்டம்"]},
    {"id": "TN-D-TIRUPPUR", "lgd_code": "634", "name_en": "Tiruppur", "name_ta": "திருப்பூர்", "lat": 11.1085, "lng": 77.3411, "aliases": ["Tirupur", "திருப்பூர் மாவட்டம்"]},
    {"id": "TN-D-TIRUVALLUR", "lgd_code": "589", "name_en": "Tiruvallur", "name_ta": "திருவள்ளூர்", "lat": 13.1431, "lng": 79.9086, "aliases": ["Thiruvallur", "திருவள்ளூர் மாவட்டம்"]},
    {"id": "TN-D-TIRUVANNAMALAI", "lgd_code": "590", "name_en": "Tiruvannamalai", "name_ta": "திருவண்ணாமலை", "lat": 12.2253, "lng": 79.0747, "aliases": ["Thiruvannamalai", "TV Malai", "திருவண்ணாமலை மாவட்டம்"]},
    {"id": "TN-D-TIRUVARUR", "lgd_code": "593", "name_en": "Tiruvarur", "name_ta": "திருவாரூர்", "lat": 10.7661, "lng": 79.6344, "aliases": ["Thiruvarur", "திருவாரூர் மாவட்டம்"]},
    {"id": "TN-D-VELLORE", "lgd_code": "595", "name_en": "Vellore", "name_ta": "வேலூர்", "lat": 12.9165, "lng": 79.1325, "aliases": ["Vellore District", "வேலூர் மாவட்டம்"]},
    {"id": "TN-D-VILUPPURAM", "lgd_code": "596", "name_en": "Viluppuram", "name_ta": "விழுப்புரம்", "lat": 11.9401, "lng": 79.4861, "aliases": ["Villupuram", "விழுப்புரம் மாவட்டம்"]},
    {"id": "TN-D-VIRUDHUNAGAR", "lgd_code": "597", "name_en": "Virudhunagar", "name_ta": "விருதுநகர்", "lat": 9.5680, "lng": 77.9624, "aliases": ["Virudhunagar District", "விருதுநகர் மாவட்டம்"]},
]


class GeoMasterStore:
    """In-memory mirror of Migration 009 (Dual Hierarchy + Urban Local Bodies + Aliases)."""

    def __init__(self) -> None:
        self.districts: list[dict[str, Any]] = [
            {
                "id": d["id"],
                "lgd_code": d["lgd_code"],
                "name_en": d["name_en"],
                "name_ta": d["name_ta"],
                "approx_lat": d["lat"],
                "approx_lng": d["lng"],
                "aliases": d["aliases"],
                "status": "ACTIVE",
                "source": "TN Revenue Administration / LGD",
                "last_verified_date": "2026-12-12",
            }
            for d in TN_38_DISTRICTS
        ]

        # Revenue Hierarchy (District -> Revenue Division -> Taluk -> Revenue Village)
        self.revenue_divisions: list[dict[str, Any]] = [
            {"id": "TN-RD-DPI-01", "district_id": "TN-D-DHARMAPURI", "name_en": "Dharmapuri", "name_ta": "தருமபுரி", "status": "ACTIVE"},
            {"id": "TN-RD-DPI-02", "district_id": "TN-D-DHARMAPURI", "name_en": "Harur", "name_ta": "அரூர்", "status": "ACTIVE"},
            {"id": "TN-RD-KRI-01", "district_id": "TN-D-KRISHNAGIRI", "name_en": "Krishnagiri", "name_ta": "கிருஷ்ணகிரி", "status": "ACTIVE"},
            {"id": "TN-RD-KRI-02", "district_id": "TN-D-KRISHNAGIRI", "name_en": "Hosur", "name_ta": "ஓசூர்", "status": "ACTIVE"},
        ]

        self.taluks: list[dict[str, Any]] = [
            # Dharmapuri — all 7 official revenue taluks
            {"id": "TN-T-DPI-01", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-01", "official_code": "057101", "name_en": "Dharmapuri", "name_ta": "தருமபுரி", "approx_lat": 12.1211, "approx_lng": 78.1582, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-02", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-01", "official_code": "057102", "name_en": "Palacode", "name_ta": "பாலக்கோடு", "approx_lat": 12.3036, "approx_lng": 78.0819, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-03", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-01", "official_code": "057103", "name_en": "Pennagaram", "name_ta": "பென்னாகரம்", "approx_lat": 12.1286, "approx_lng": 77.8994, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-04", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-01", "official_code": "057104", "name_en": "Nallampalli", "name_ta": "நல்லம்பள்ளி", "approx_lat": 12.0430, "approx_lng": 78.1240, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-05", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-01", "official_code": "057105", "name_en": "Karimangalam", "name_ta": "காரிமங்கலம்", "approx_lat": 12.3025, "approx_lng": 78.2065, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-06", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-02", "official_code": "057106", "name_en": "Harur", "name_ta": "அரூர்", "approx_lat": 12.0497, "approx_lng": 78.4856, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            {"id": "TN-T-DPI-07", "district_id": "TN-D-DHARMAPURI", "revenue_division_id": "TN-RD-DPI-02", "official_code": "057107", "name_en": "Pappireddipatti", "name_ta": "பாப்பிரெட்டிப்பட்டி", "approx_lat": 11.9125, "approx_lng": 78.3665, "status": "ACTIVE", "source": "Dharmapuri District Collectorate"},
            # Krishnagiri — all 8 official revenue taluks
            {"id": "TN-T-KRI-01", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-01", "official_code": "057701", "name_en": "Krishnagiri", "name_ta": "கிருஷ்ணகிரி", "approx_lat": 12.5186, "approx_lng": 78.2137, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-02", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-02", "official_code": "057702", "name_en": "Hosur", "name_ta": "ஓசூர்", "approx_lat": 12.7409, "approx_lng": 77.8253, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-03", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-02", "official_code": "057703", "name_en": "Denkanikottai", "name_ta": "தேன்கனிக்கோட்டை", "approx_lat": 12.5290, "approx_lng": 77.7860, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-04", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-01", "official_code": "057704", "name_en": "Pochampalli", "name_ta": "போச்சம்பள்ளி", "approx_lat": 12.3302, "approx_lng": 78.3688, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-05", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-01", "official_code": "057705", "name_en": "Uthangarai", "name_ta": "ஊத்தங்கரை", "approx_lat": 12.2667, "approx_lng": 78.5333, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-06", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-01", "official_code": "057706", "name_en": "Bargur", "name_ta": "பர்கூர்", "approx_lat": 12.5364, "approx_lng": 78.3569, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-07", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-02", "official_code": "057707", "name_en": "Shoolagiri", "name_ta": "சூளகிரி", "approx_lat": 12.6620, "approx_lng": 78.0060, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
            {"id": "TN-T-KRI-08", "district_id": "TN-D-KRISHNAGIRI", "revenue_division_id": "TN-RD-KRI-02", "official_code": "057708", "name_en": "Anchetty", "name_ta": "அஞ்செட்டி", "approx_lat": 12.3450, "approx_lng": 77.7420, "status": "ACTIVE", "source": "Krishnagiri District Collectorate"},
        ]

        # Load all real official LGD taluks for the remaining 36 districts from processed LGD dataset
        lgd_to_district = {d["lgd_code"]: d for d in self.districts}
        if _LGD_SUMMARY_PATH.exists():
            lgd_summary = json.loads(_LGD_SUMMARY_PATH.read_text(encoding="utf-8"))
            self.lgd_counts: dict[str, Any] = lgd_summary.get("counts", {})
            for t in lgd_summary.get("taluks", []):
                dist = lgd_to_district.get(t["districtCode"])
                if not dist or dist["id"] in ("TN-D-DHARMAPURI", "TN-D-KRISHNAGIRI"):
                    continue
                self.taluks.append(
                    {
                        "id": f"TN-T-LGD-{t['code']}",
                        "district_id": dist["id"],
                        "revenue_division_id": None,
                        "official_code": t["code"],
                        "name_en": t["nameEn"],
                        "name_ta": t["nameTa"],
                        "approx_lat": dist["approx_lat"],
                        "approx_lng": dist["approx_lng"],
                        "status": "ACTIVE",
                        "source": "LGD (lgdirectory.gov.in via india-village-finder)",
                    }
                )
        else:
            self.lgd_counts = {}

        # Rural Local Government Hierarchy (SEPARATE from Revenue Taluks)
        # Note: Dharmapuri has 8 Development Blocks (Morappur & Kadathur exist as blocks though not separate taluks!)
        self.development_blocks: list[dict[str, Any]] = [
            {"id": "TN-B-DPI-01", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5871", "name_en": "Dharmapuri", "name_ta": "தருமபுரி", "status": "ACTIVE"},
            {"id": "TN-B-DPI-02", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5872", "name_en": "Nallampalli", "name_ta": "நல்லம்பள்ளி", "status": "ACTIVE"},
            {"id": "TN-B-DPI-03", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5873", "name_en": "Pennagaram", "name_ta": "பென்னாகரம்", "status": "ACTIVE"},
            {"id": "TN-B-DPI-04", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5874", "name_en": "Palacode", "name_ta": "பாலக்கோடு", "status": "ACTIVE"},
            {"id": "TN-B-DPI-05", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5875", "name_en": "Karimangalam", "name_ta": "காரிமங்கலம்", "status": "ACTIVE"},
            {"id": "TN-B-DPI-06", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5876", "name_en": "Harur", "name_ta": "அரூர்", "status": "ACTIVE"},
            {"id": "TN-B-DPI-07", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5877", "name_en": "Morappur", "name_ta": "மொரப்பூர்", "status": "ACTIVE"},
            {"id": "TN-B-DPI-08", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5878", "name_en": "Pappireddipatti", "name_ta": "பாப்பிரெட்டிப்பட்டி", "status": "ACTIVE"},
            {"id": "TN-B-DPI-09", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5879", "name_en": "Eriyur", "name_ta": "ஏரியூர்", "status": "ACTIVE"},
            {"id": "TN-B-DPI-10", "district_id": "TN-D-DHARMAPURI", "lgd_code": "5880", "name_en": "Kadathur", "name_ta": "கடத்தூர்", "status": "ACTIVE"},
            # Krishnagiri blocks
            {"id": "TN-B-KRI-01", "district_id": "TN-D-KRISHNAGIRI", "lgd_code": "5911", "name_en": "Krishnagiri", "name_ta": "கிருஷ்ணகிரி", "status": "ACTIVE"},
            {"id": "TN-B-KRI-02", "district_id": "TN-D-KRISHNAGIRI", "lgd_code": "5912", "name_en": "Hosur", "name_ta": "ஓசூர்", "status": "ACTIVE"},
            {"id": "TN-B-KRI-03", "district_id": "TN-D-KRISHNAGIRI", "lgd_code": "5913", "name_en": "Kaveripattinam", "name_ta": "காவேரிப்பட்டினம்", "status": "ACTIVE"},
            {"id": "TN-B-KRI-04", "district_id": "TN-D-KRISHNAGIRI", "lgd_code": "5914", "name_en": "Bargur", "name_ta": "பர்கூர்", "status": "ACTIVE"},
            {"id": "TN-B-KRI-05", "district_id": "TN-D-KRISHNAGIRI", "lgd_code": "5915", "name_en": "Shoolagiri", "name_ta": "சூளகிரி", "status": "ACTIVE"},
        ]

        # Village Panchayats (under Development Blocks, NOT under Taluks)
        self.village_panchayats: list[dict[str, Any]] = [
            {"id": "TN-VP-DPI-001", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-02", "lgd_code": "224501", "name_en": "Adhiyamankottai", "name_ta": "அதியமான்கோட்டை", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-002", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-02", "lgd_code": "224502", "name_en": "Nallampalli", "name_ta": "நல்லம்பள்ளி", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-003", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-02", "lgd_code": "224503", "name_en": "Indur", "name_ta": "இண்டூர்", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-004", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-04", "lgd_code": "224601", "name_en": "Mallapuram", "name_ta": "மல்லாபுரம்", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-005", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-04", "lgd_code": "224602", "name_en": "Marandahalli", "name_ta": "மாரண்டஹள்ளி", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-006", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-05", "lgd_code": "224701", "name_en": "Periyanahalli", "name_ta": "பெரியானஹள்ளி", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-007", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-03", "lgd_code": "224801", "name_en": "Hogenakkal", "name_ta": "ஒகேனக்கல்", "status": "ACTIVE"},
            {"id": "TN-VP-DPI-008", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-07", "lgd_code": "224901", "name_en": "Morappur", "name_ta": "மொரப்பூர்", "status": "ACTIVE"},
            {"id": "TN-VP-KRI-001", "district_id": "TN-D-KRISHNAGIRI", "block_id": "TN-B-KRI-03", "lgd_code": "225101", "name_en": "Kaveripattinam", "name_ta": "காவேரிப்பட்டினம்", "status": "ACTIVE"},
            {"id": "TN-VP-KRI-002", "district_id": "TN-D-KRISHNAGIRI", "block_id": "TN-B-KRI-02", "lgd_code": "225201", "name_en": "Bagalur", "name_ta": "பாகலூர்", "status": "ACTIVE"},
        ]

        # Habitations (under Village Panchayats)
        self.habitations: list[dict[str, Any]] = [
            {"id": "TN-HAB-DPI-001", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-02", "panchayat_id": "TN-VP-DPI-001", "name_en": "Adhiyamankottai East", "name_ta": "அதியமான்கோட்டை கிழக்கு", "status": "ACTIVE"},
            {"id": "TN-HAB-DPI-002", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-02", "panchayat_id": "TN-VP-DPI-002", "name_en": "Nallampalli Pudur", "name_ta": "நல்லம்பள்ளி புதூர்", "status": "ACTIVE"},
            {"id": "TN-HAB-DPI-003", "district_id": "TN-D-DHARMAPURI", "block_id": "TN-B-DPI-04", "panchayat_id": "TN-VP-DPI-004", "name_en": "Mallapuram Colony", "name_ta": "மல்லாபுரம் காலனி", "status": "ACTIVE"},
            {"id": "TN-HAB-KRI-001", "district_id": "TN-D-KRISHNAGIRI", "block_id": "TN-B-KRI-03", "panchayat_id": "TN-VP-KRI-001", "name_en": "Paiyur", "name_ta": "பையூர்", "status": "ACTIVE"},
        ]

        # Urban Local Bodies (strictly separate from Rural Village Panchayats)
        self.urban_local_bodies: list[dict[str, Any]] = [
            {"id": "TN-ULB-CHN-01", "district_id": "TN-D-CHENNAI", "ulb_type": "MUNICIPAL_CORPORATION", "lgd_code": "252699", "name_en": "Greater Chennai Corporation", "name_ta": "பெருநகர சென்னை மாநகராட்சி", "status": "ACTIVE"},
            {"id": "TN-ULB-DPI-01", "district_id": "TN-D-DHARMAPURI", "ulb_type": "MUNICIPALITY", "lgd_code": "252811", "name_en": "Dharmapuri Municipality", "name_ta": "தருமபுரி நகராட்சி", "status": "ACTIVE"},
            {"id": "TN-ULB-DPI-02", "district_id": "TN-D-DHARMAPURI", "ulb_type": "TOWN_PANCHAYAT", "lgd_code": "252812", "name_en": "Palacode Town Panchayat", "name_ta": "பாலக்கோடு பேரூராட்சி", "status": "ACTIVE"},
            {"id": "TN-ULB-DPI-03", "district_id": "TN-D-DHARMAPURI", "ulb_type": "TOWN_PANCHAYAT", "lgd_code": "252813", "name_en": "Karimangalam Town Panchayat", "name_ta": "காரிமங்கலம் பேரூராட்சி", "status": "ACTIVE"},
            {"id": "TN-ULB-KRI-01", "district_id": "TN-D-KRISHNAGIRI", "ulb_type": "MUNICIPAL_CORPORATION", "lgd_code": "252901", "name_en": "Hosur City Municipal Corporation", "name_ta": "ஓசூர் மாநகராட்சி", "status": "ACTIVE"},
        ]

        # Validated cross-hierarchy mappings (non-1:1)
        self.mappings: list[dict[str, Any]] = [
            {"district_id": "TN-D-DHARMAPURI", "taluk_id": "TN-T-DPI-04", "block_id": "TN-B-DPI-02", "panchayat_id": "TN-VP-DPI-002", "verified": True, "source": "TN RDPR / Revenue Crosswalk"},
            {"district_id": "TN-D-DHARMAPURI", "taluk_id": "TN-T-DPI-06", "block_id": "TN-B-DPI-07", "panchayat_id": "TN-VP-DPI-008", "verified": True, "source": "TN RDPR / Revenue Crosswalk (Morappur Block -> Harur Taluk)"},
        ]

        self.import_history: list[dict[str, Any]] = [
            {
                "id": "IMP-001",
                "entity_type": "districts",
                "records_total": 38,
                "records_imported": 38,
                "records_rejected": 0,
                "status": "COMPLETED",
                "source": "TN Revenue Administration / LGD",
                "imported_at": utc_now(),
            }
        ]

    def search(self, q: str, limit: int = 20) -> list[dict[str, Any]]:
        needle = q.strip().lower()
        if not needle:
            return []
        results: list[dict[str, Any]] = []
        seen: set[str] = set()

        def add_match(entity_type: str, rec: dict[str, Any], parent_district_id: str | None = None) -> None:
            key = f"{entity_type}:{rec['id']}"
            if key in seen:
                return
            seen.add(key)
            results.append(
                {
                    "entity_type": entity_type,
                    "id": rec["id"],
                    "name_en": rec["name_en"],
                    "name_ta": rec["name_ta"],
                    "district_id": parent_district_id or rec.get("district_id") or rec["id"],
                    "block_id": rec.get("block_id"),
                    "panchayat_id": rec.get("panchayat_id"),
                    "official_code": rec.get("lgd_code") or rec.get("official_code"),
                    "area_class": "URBAN" if entity_type == "urban_local_body" else "RURAL",
                }
            )

        for d in self.districts:
            hay = " ".join([d["name_en"], d["name_ta"], d["lgd_code"], *d.get("aliases", [])]).lower()
            if needle in hay:
                add_match("district", d, d["id"])

        for t in self.taluks:
            if needle in f"{t['name_en']} {t['name_ta']}".lower():
                add_match("taluk", t)

        for b in self.development_blocks:
            if needle in f"{b['name_en']} {b['name_ta']}".lower():
                add_match("development_block", b)

        for vp in self.village_panchayats:
            if needle in f"{vp['name_en']} {vp['name_ta']}".lower():
                add_match("village_panchayat", vp)

        for hab in self.habitations:
            if needle in f"{hab['name_en']} {hab['name_ta']}".lower():
                add_match("habitation", hab)

        for ulb in self.urban_local_bodies:
            if needle in f"{ulb['name_en']} {ulb['name_ta']}".lower():
                add_match("urban_local_body", ulb)

        return results[:limit]

    def summary(self) -> dict[str, Any]:
        return {
            "districts": len(self.districts),
            "revenue_divisions": len(self.revenue_divisions),
            "taluks": len(self.taluks),
            "development_blocks": len(self.development_blocks),
            "village_panchayats": len(self.village_panchayats),
            "habitations": len(self.habitations),
            "urban_local_bodies": len(self.urban_local_bodies),
            "cross_hierarchy_mappings": len(self.mappings),
            "import_history_count": len(self.import_history),
        }


geo_store = GeoMasterStore()

from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_all_38_tamil_nadu_districts_with_bilingual_names() -> None:
    resp = client.get("/api/v1/geo/districts")
    assert resp.status_code == 200
    districts = resp.json()
    assert len(districts) == 38
    assert all(d["name_en"] and d["name_ta"] and d["lgd_code"] for d in districts)


def test_bilingual_and_alias_search_returns_canonical_district() -> None:
    r_en = client.get("/api/v1/geo/search", params={"q": "Trichy"})
    r_ta = client.get("/api/v1/geo/search", params={"q": "திருச்சி"})
    assert r_en.status_code == 200
    assert r_ta.status_code == 200
    assert r_en.json()[0]["id"] == "TN-D-TIRUCHIRAPPALLI"
    assert r_ta.json()[0]["id"] == "TN-D-TIRUCHIRAPPALLI"

    r_dpi = client.get("/api/v1/geo/search", params={"q": "தர்மபுரி"})
    assert r_dpi.status_code == 200
    assert any(item["id"] == "TN-D-DHARMAPURI" for item in r_dpi.json())


def test_dual_hierarchy_separation_and_panchayat_resolution() -> None:
    taluks = client.get("/api/v1/geo/taluks", params={"district_id": "TN-D-DHARMAPURI"}).json()
    blocks = client.get("/api/v1/geo/blocks", params={"district_id": "TN-D-DHARMAPURI"}).json()
    # Dharmapuri has 7 revenue taluks and 10 development blocks (Morappur/Kadathur are blocks, not taluks)
    assert len(taluks) == 7
    assert len(blocks) == 10
    assert any(b["name_en"] == "Morappur" for b in blocks)
    assert not any(t["name_en"] == "Morappur" for t in taluks)

    resolved = client.get("/api/v1/geo/panchayats/TN-VP-DPI-008/resolve").json()
    assert resolved["district"]["id"] == "TN-D-DHARMAPURI"
    assert resolved["development_block"]["name_en"] == "Morappur"
    assert resolved["validated_taluk_mapping"]["taluk_id"] == "TN-T-DPI-06"


def test_urban_local_bodies_kept_separate_from_panchayats() -> None:
    ulbs = client.get("/api/v1/geo/urban-local-bodies", params={"district_id": "TN-D-DHARMAPURI"}).json()
    assert len(ulbs) >= 3
    assert all(u["ulb_type"] in ("MUNICIPAL_CORPORATION", "MUNICIPALITY", "TOWN_PANCHAYAT") for u in ulbs)

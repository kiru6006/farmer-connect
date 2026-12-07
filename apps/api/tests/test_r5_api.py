from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_multi_state_configs() -> None:
    r = client.get("/api/v1/states")
    assert r.status_code == 200
    codes = {s["state_code"] for s in r.json()}
    assert {"TN", "KA", "AP", "TS"}.issubset(codes)

    ka = client.get("/api/v1/states/KA/config")
    assert ka.status_code == 200
    assert ka.json()["default_lang"] == "kn"
    assert ka.json()["lgd_code"] == "29"

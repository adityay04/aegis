import pytest
import httpx
from httpx import AsyncClient
from aegis.api.app import app, experiments_db


@pytest.fixture(autouse=True)
def clear_db():
    experiments_db.clear()
    yield
    experiments_db.clear()


@pytest.fixture
def client():
    transport = httpx.ASGITransport(app=app)
    return AsyncClient(transport=transport, base_url="http://test")


async def test_health_check(client):
    async with client as ac:
        response = await ac.get("/health")
        assert response.status_code == 200
        assert response.json() == {"status": "ok"}


async def test_create_and_get_experiment(client):
    payload = {
        "id": "exp-api-1",
        "name": "API Test Experiment",
        "iterations": 2,
        "model_name": "mock",
        "model_version": "1.0",
        "evaluator_name": "RuleBasedEvaluator",
        "random_seed": 42
    }

    async with client as ac:
        response = await ac.post("/experiments", json=payload)
        
        if response.status_code != 201:
            print("VALIDATION ERROR:", response.json())
            
        assert response.status_code == 201
        data = response.json()
        assert data["config"]["id"] == "exp-api-1"
        assert len(data["results"]) == 2

        get_response = await ac.get("/experiments/exp-api-1")
        assert get_response.status_code == 200
        assert get_response.json()["config"]["id"] == "exp-api-1"


async def test_get_nonexistent_experiment(client):
    async with client as ac:
        response = await ac.get("/experiments/fake-id")
        assert response.status_code == 404
        assert response.json()["detail"] == "Experiment not found"
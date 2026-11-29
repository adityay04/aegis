import pytest
from fastapi.testclient import TestClient
from aegis.api.app import app, experiments_db


@pytest.fixture(autouse=True)
def clear_db():
    experiments_db.clear()
    yield
    experiments_db.clear()


@pytest.fixture
def client():
    return TestClient(app)


def test_websocket_experiment_run(client):
    with client.websocket_connect("/ws/experiments") as websocket:
        payload = {
            "action": "run",
            "config": {
                "id": "ws-exp-1",
                "name": "WebSocket Test",
                "iterations": 2,
                "random_seed": 42
            }
        }
        websocket.send_json(payload)

        event1 = websocket.receive_json()
        assert event1["event"] == "iteration_started"
        assert event1["data"]["iteration"] == 1

        event2 = websocket.receive_json()
        assert event2["event"] == "evaluation_completed"
        assert event2["data"]["iteration"] == 1
        assert "score" in event2["data"]

        event3 = websocket.receive_json()
        assert event3["event"] == "iteration_started"
        assert event3["data"]["iteration"] == 2

        event4 = websocket.receive_json()
        assert event4["event"] == "evaluation_completed"
        assert event4["data"]["iteration"] == 2

        event5 = websocket.receive_json()
        assert event5["event"] == "experiment_finished"
        assert event5["data"]["total_iterations"] == 2

    assert "ws-exp-1" in experiments_db
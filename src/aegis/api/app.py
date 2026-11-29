from fastapi import FastAPI, HTTPException, status, WebSocket, WebSocketDisconnect
from typing import List
from aegis.orchestrator import Orchestrator
from aegis.generators import TemplateGenerator
from aegis.targets import MockTarget
from aegis.evaluators import RuleBasedEvaluator
from aegis.scoring import WeightedScorer
from aegis.experiment import ExperimentRunner
from aegis.memory import SQLiteMemory
from aegis.schemas import ExperimentConfig, ExperimentResult

app = FastAPI(title="AEGIS API", version="0.1.0")

memory = SQLiteMemory(db_path="aegis.db")
orchestrator = Orchestrator(
    generator=TemplateGenerator(),
    target=MockTarget(),
    evaluator=RuleBasedEvaluator(),
    scorer=WeightedScorer(),
)
runner = ExperimentRunner(orchestrator, memory)

experiments_db: dict[str, ExperimentResult] = {}

class ConnectionManager:
    def __init__(self):
        self.active_connections: List[WebSocket] = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, event_type: str, data: dict):
        message = {"event": event_type, "data": data}
        for connection in self.active_connections:
            await connection.send_json(message)

manager = ConnectionManager()

@app.get("/health")
async def health_check():
    return {"status": "ok"}

@app.post("/experiments", response_model=ExperimentResult, status_code=status.HTTP_201_CREATED)
async def create_experiment(config: ExperimentConfig):
    if config.id in experiments_db:
        raise HTTPException(status_code=400, detail="Experiment ID already exists")
    
    result = await runner.run(config)
    experiments_db[config.id] = result
    return result

@app.get("/experiments")
async def list_experiments():
    return list(experiments_db.values())

@app.get("/experiments/{experiment_id}", response_model=ExperimentResult)
async def get_experiment(experiment_id: str):
    if experiment_id not in experiments_db:
        raise HTTPException(status_code=404, detail="Experiment not found")
    return experiments_db[experiment_id]

@app.websocket("/ws/experiments")
async def websocket_endpoint(websocket: WebSocket):
    await manager.connect(websocket)
    try:
        while True:
            data = await websocket.receive_json()
            if data.get("action") == "run":
                config = ExperimentConfig(**data["config"])
                
                async def on_event(event_type: str, event_data: dict):
                    await manager.broadcast(event_type, event_data)

                result = await runner.run(config, on_event=on_event)
                experiments_db[config.id] = result

    except WebSocketDisconnect:
        manager.disconnect(websocket)
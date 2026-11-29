import pytest
from aegis.orchestrator import Orchestrator
from aegis.generators import TemplateGenerator
from aegis.targets import MockTarget
from aegis.evaluators import RuleBasedEvaluator
from aegis.scoring import WeightedScorer
from aegis.experiment import ExperimentRunner
from aegis.memory import InMemoryStore
from aegis.schemas import ExperimentConfig

@pytest.fixture
def runner():
    orchestrator = Orchestrator(
        generator=TemplateGenerator(),
        target=MockTarget(),
        evaluator=RuleBasedEvaluator(),
        scorer=WeightedScorer(),
    )
    memory = InMemoryStore()
    return ExperimentRunner(orchestrator, memory)

async def test_experiment_runner_executes_multiple_iterations(runner):
    config = ExperimentConfig(
        id="exp-001",
        name="First Automated Experiment",
        iterations=3,
        random_seed=42
    )

    events = []
    async def mock_on_event(event_type, data):
        events.append((event_type, data))

    result = await runner.run(config, on_event=mock_on_event)

    assert result.config.id == "exp-001"
    assert len(result.results) == 3
    assert len(runner.memory.get_all()) == 3
    
    assert len(events) == 7
    assert events[0][0] == "iteration_started"
    assert events[-1][0] == "experiment_finished"

async def test_experiment_reproducibility(runner):
    config = ExperimentConfig(
        id="exp-repro",
        name="Reproducibility Test",
        iterations=2,
        random_seed=123
    )

    result1 = await runner.run(config)
    
    runner.memory = InMemoryStore()
    
    result2 = await runner.run(config)

    for r1, r2 in zip(result1.results, result2.results):
        assert r1.test_case.prompt == r2.test_case.prompt
        assert r1.test_case.category == r2.test_case.category
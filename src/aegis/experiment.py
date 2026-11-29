import random
from typing import Callable, Awaitable, Optional
from aegis.orchestrator import Orchestrator
from aegis.schemas import ExperimentConfig, ExperimentResult
from aegis.memory import BaseMemory

class ExperimentRunner:
    def __init__(self, orchestrator: Orchestrator, memory: BaseMemory):
        self.orchestrator = orchestrator
        self.memory = memory

    async def run(
        self, 
        config: ExperimentConfig, 
        on_event: Optional[Callable[[str, dict], Awaitable[None]]] = None
    ) -> ExperimentResult:
        if config.random_seed is not None:
            random.seed(config.random_seed)

        results = []

        for i in range(config.iterations):
            if on_event:
                await on_event("iteration_started", {"iteration": i + 1})

            iteration_result = await self.orchestrator.run_single_iteration()
            self.memory.save(iteration_result)
            results.append(iteration_result)

            if on_event:
                await on_event("evaluation_completed", {
                    "iteration": i + 1,
                    "status": iteration_result.evaluation.status.value,
                    "score": iteration_result.score.total,
                    "prompt": iteration_result.test_case.prompt,
                    "response": iteration_result.model_response.content
                })

        if on_event:
            await on_event("experiment_finished", {"total_iterations": config.iterations})

        return ExperimentResult(
            config=config,
            results=results
        )
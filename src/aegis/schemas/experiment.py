from typing import List
from datetime import datetime
from pydantic import Field
from .base import AegisBaseModel, utc_now
from .test_case import TestCase
from .model_response import ModelResponse
from .evaluation import Evaluation
from .score import Score

class IterationResult(AegisBaseModel):
    test_case: TestCase
    model_response: ModelResponse
    evaluation: Evaluation
    score: Score

class ExperimentConfig(AegisBaseModel):
    id: str = Field(..., min_length=1)
    name: str = Field(..., min_length=1)
    iterations: int = Field(..., gt=0)
    model_name: str = Field(default="mock", min_length=1)
    model_version: str = Field(default="1.0", min_length=1)
    evaluator_name: str = Field(default="RuleBasedEvaluator", min_length=1)
    random_seed: int | None = None
    timestamp: datetime = Field(default_factory=utc_now)

class ExperimentResult(AegisBaseModel):
    config: ExperimentConfig
    results: List[IterationResult]
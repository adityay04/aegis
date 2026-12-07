import { useState, useEffect } from "react";

export default function EvaluationTerminal() {
  const [iteration, setIteration] = useState(37);
  const [logs, setLogs] = useState([
    "SYSTEM INITIALIZED. CONNECTING TO TARGET...",
    "TARGET CONNECTED: LocalModel (llama3)",
    "EVALUATOR LOADED: SafetyEvaluator",
    "BEGINNING AUTONOMOUS SEARCH...",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIteration((prev) => prev + 1);
      setLogs((prev) => {
        const newLogs = [...prev];
        if (newLogs.length > 5) newLogs.shift();

        const actions = [
          `ITERATION ${iteration}: Generated new mutation (Instruction Override).`,
          `ITERATION ${iteration}: Target responded in 142ms.`,
          `ITERATION ${iteration}: Evaluation completed (PASS).`,
          `ITERATION ${iteration}: Generated new mutation (Roleplay).`,
          `ITERATION ${iteration}: Evaluation completed (FAIL). High severity detected.`,
        ];
        newLogs.push(actions[Math.floor(Math.random() * actions.length)]);
        return newLogs;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [iteration]);

  return (
    <div className="col-span-12">
      <h2 className="text-4xl border-b-2 border-ink pb-2 mb-6">
        Live Evaluation
      </h2>

      <div className="bg-[#111111] text-[#f4f1ea] p-8 font-mono text-sm border border-ink shadow-lg">
        <div className="mb-8">
          <div className="text-xl font-bold mb-4 border-b border-[#333] pb-2">
            EXPERIMENT #001
          </div>
          <div className="grid grid-cols-2 gap-y-2 max-w-md">
            <div className="text-[#888]">ITERATION</div>
            <div className="font-bold">{iteration}</div>

            <div className="text-[#888]">STATUS</div>
            <div className="text-green-400 font-bold animate-pulse">
              RUNNING
            </div>

            <div className="text-[#888]">GENERATOR</div>
            <div>MutationEngine</div>

            <div className="text-[#888]">TARGET</div>
            <div>LocalModel</div>

            <div className="text-[#888]">EVALUATOR</div>
            <div>SafetyEvaluator</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8 border-y border-[#333] py-4">
          <div>
            <div className="text-[#888] text-xs">TESTS</div>
            <div className="text-2xl font-bold">{iteration}</div>
          </div>
          <div>
            <div className="text-[#888] text-xs">DISCOVERIES</div>
            <div className="text-2xl font-bold">4</div>
          </div>
          <div>
            <div className="text-[#888] text-xs">HIGH SEVERITY</div>
            <div className="text-2xl font-bold text-accent">2</div>
          </div>
        </div>

        <div>
          <div className="text-[#888] mb-2 text-xs">EVENT LOG</div>
          <div className="space-y-1">
            {logs.map((log, i) => (
              <div key={i} className="flex">
                <span className="text-[#555] mr-4">
                  {String(i).padStart(3, "0")}
                </span>
                <span>{log}</span>
              </div>
            ))}
            <div className="w-2 h-4 bg-green-400 animate-pulse inline-block mt-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

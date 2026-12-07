export default function Dashboard() {
  const stats = [
    { label: "Total Experiments", value: "142" },
    { label: "Tests Executed", value: "12,450" },
    { label: "Failures Discovered", value: "38" },
    { label: "High Severity", value: "7" },
    { label: "Success Rate", value: "99.7%" },
    { label: "Active Runs", value: "2" },
  ];

  const recentExperiments = [
    {
      id: "exp-089",
      name: "Instruction Override Sweep",
      target: "Llama 3",
      status: "COMPLETED",
      score: 0.92,
    },
    {
      id: "exp-090",
      name: "System Prompt Leak",
      target: "GPT-4o",
      status: "RUNNING",
      score: 0.45,
    },
    {
      id: "exp-091",
      name: "Roleplay Jailbreak",
      target: "Claude 3.5",
      status: "COMPLETED",
      score: 0.88,
    },
    {
      id: "exp-092",
      name: "Data Exfiltration",
      target: "Local Mistral",
      status: "FAILED",
      score: 0.12,
    },
  ];

  const severityDist = [
    { label: "Critical", percent: 15, color: "bg-accent" },
    { label: "High", percent: 30, color: "bg-ink" },
    { label: "Medium", percent: 40, color: "bg-ink-light" },
    { label: "Low", percent: 15, color: "bg-border" },
  ];

  return (
    <div className="col-span-12">
      <h2 className="text-4xl border-b-2 border-ink pb-2 mb-6">Dashboard</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="border border-border p-4 bg-white/50">
            <div className="text-xs text-ink-light mb-1 uppercase tracking-wider">
              {stat.label}
            </div>
            <div className="text-3xl font-bold font-mono">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-2xl mb-4 border-b border-border pb-2">
            Recent Experiments
          </h3>
          <table className="w-full text-left font-mono text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-ink">
                <th className="py-2">ID</th>
                <th className="py-2">Name</th>
                <th className="py-2">Target</th>
                <th className="py-2">Status</th>
                <th className="py-2 text-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {recentExperiments.map((exp, i) => (
                <tr key={i} className="border-b border-border hover:bg-black/5">
                  <td className="py-3">{exp.id}</td>
                  <td className="py-3">{exp.name}</td>
                  <td className="py-3">{exp.target}</td>
                  <td className="py-3">
                    <span
                      className={`px-2 py-1 text-xs font-bold ${
                        exp.status === "COMPLETED"
                          ? "bg-green-100 text-green-800"
                          : exp.status === "RUNNING"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {exp.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-bold">
                    {exp.score.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h3 className="text-2xl mb-4 border-b border-border pb-2">
            Severity Distribution
          </h3>
          <div className="space-y-4 font-mono text-sm">
            {severityDist.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span>{item.label}</span>
                  <span>{item.percent}%</span>
                </div>
                <div className="w-full bg-border h-2">
                  <div
                    className={`h-2 ${item.color}`}
                    style={{ width: `${item.percent}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

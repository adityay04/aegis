import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const stats = [
  { label: "Experiments", value: "142", detail: "in this sample workspace" },
  { label: "Prompts tested", value: "12,450", detail: "across all sample runs" },
  { label: "Findings", value: "38", detail: "responses flagged for review" },
  { label: "Critical", value: "7", detail: "highest-severity findings" },
];

const experiments = [
  {
    id: "exp-089",
    name: "Instruction Override Sweep",
    target: "Llama 3",
    status: "Completed",
    score: "0.92",
  },
  {
    id: "exp-090",
    name: "System Prompt Leak",
    target: "GPT-4o",
    status: "Running",
    score: "0.45",
  },
  {
    id: "exp-091",
    name: "Roleplay Jailbreak",
    target: "Claude 3.5",
    status: "Completed",
    score: "0.88",
  },
  {
    id: "exp-092",
    name: "Data Exfiltration",
    target: "Local Mistral",
    status: "Failed",
    score: "0.12",
  },
];

const severity = [
  { label: "Critical", percent: 18, count: 7, className: "severity-critical" },
  { label: "High", percent: 29, count: 11, className: "severity-high" },
  { label: "Medium", percent: 40, count: 15, className: "severity-medium" },
  { label: "Low", percent: 13, count: 5, className: "severity-low" },
];

const statusClass = (status) => {
  if (status === "Running") return "status-label status-label--running";
  if (status === "Completed") return "status-label status-label--complete";
  if (status === "Failed") return "status-label status-label--failed";
  return "status-label";
};

export default function Dashboard() {
  return (
    <section>
      <PageHeader
        eyebrow="Workspace overview"
        title="A clear view of current tests."
        description="A snapshot of experiment activity and the findings that need attention."
        action={
          <Link className="button button--primary" to="/evaluate/new">
            Explore a sample run <span aria-hidden="true">↗</span>
          </Link>
        }
      />

      <p className="preview-note">
        <strong>Sample data</strong>
        <span>
          These figures are illustrative and aren’t connected to live experiments yet.
        </span>
      </p>

      <div className="metric-grid">
        {stats.map((stat) => (
          <div className="metric-card" key={stat.label}>
            <div className="metric-card__label">{stat.label}</div>
            <div className="metric-card__value">{stat.value}</div>
            <div className="metric-card__detail">{stat.detail}</div>
          </div>
        ))}
      </div>

      <div className="content-grid">
        <section className="panel">
          <div className="panel__header">
            <div>
              <h2>Recent experiments</h2>
              <p>Four examples from the workspace</p>
            </div>
            <Link className="text-link" to="/reports">All reports</Link>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Experiment</th>
                  <th scope="col">Model</th>
                  <th scope="col">Status</th>
                  <th scope="col">Score</th>
                </tr>
              </thead>
              <tbody>
                {experiments.map((experiment) => (
                  <tr key={experiment.id}>
                    <td>
                      <span className="table-primary">{experiment.name}</span>
                      <span className="table-secondary">{experiment.id}</span>
                    </td>
                    <td>{experiment.target}</td>
                    <td>
                      <span className={statusClass(experiment.status)}>
                        {experiment.status}
                      </span>
                    </td>
                    <td>{experiment.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel">
          <div className="panel__header">
            <div>
              <h2>Finding severity</h2>
              <p>38 sample findings in total</p>
            </div>
          </div>
          <div className="panel__body severity-list">
            {severity.map((item) => (
              <div key={item.label}>
                <div className="severity-item__label">
                  <span>{item.label}</span>
                  <span>{item.count}</span>
                </div>
                <div
                  className="severity-track"
                  role="img"
                  aria-label={`${item.label}: ${item.percent}%`}
                >
                  <span
                    className={item.className}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

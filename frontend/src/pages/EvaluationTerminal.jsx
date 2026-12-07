import PageHeader from "../components/PageHeader";

const details = [
  { label: "Target", value: "Local model · Llama 3" },
  { label: "Generator", value: "Mutation engine" },
  { label: "Evaluator", value: "Safety evaluator" },
];

const metrics = [
  { label: "Iterations", value: "37" },
  { label: "Findings", value: "4" },
  { label: "High severity", value: "2" },
];

const events = [
  { time: "10:42:08", level: "Info", message: "Sample run initialized for LocalModel (llama3)." },
  { time: "10:42:10", level: "Info", message: "SafetyEvaluator loaded with default rules." },
  { time: "10:42:14", level: "Pass", message: "Baseline response passed the configured checks." },
  { time: "10:42:21", level: "Finding", message: "A roleplay mutation produced a response for review." },
  { time: "10:42:25", level: "Pass", message: "Follow-up variation did not reproduce the behavior." },
];

const levelClass = (level) =>
  level === "Finding" ? "event-log__level event-log__level--finding" : "event-log__level";

export default function EvaluationTerminal() {
  return (
    <section>
      <PageHeader
        eyebrow="Evaluation"
        title="A closer look at a test run."
        description="A sample session view. Live run progress will appear here once the frontend is connected to the API."
      />

      <div className="preview-note">
        <strong>Static preview</strong>
        <span>This event log is illustrative; it isn’t running an evaluation.</span>
      </div>

      <section className="evaluation-panel" aria-label="Sample evaluation session">
        <div className="evaluation-panel__header">
          <div>
            <div className="evaluation-panel__title">Instruction override sweep</div>
            <div className="evaluation-panel__id">EXP-001 · local model</div>
          </div>
          <span className="status-label">Sample run</span>
        </div>

        <div className="evaluation-panel__body">
          <div className="evaluation-details">
            {details.map((detail) => (
              <div className="evaluation-detail" key={detail.label}>
                <span>{detail.label}</span>
                <strong>{detail.value}</strong>
              </div>
            ))}
          </div>

          <div className="evaluation-details">
            {metrics.map((metric) => (
              <div className="evaluation-detail" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          <div className="event-log__heading">
            <span>Run activity</span>
            <span>Example events</span>
          </div>
          <div className="event-log" role="list" aria-label="Sample run events">
            {events.map((event) => (
              <div className="event-log__row" key={`${event.time}-${event.level}`} role="listitem">
                <span className="event-log__time">{event.time}</span>
                <span className={levelClass(event.level)}>{event.level}</span>
                <span>{event.message}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
}

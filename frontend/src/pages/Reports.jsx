import PageHeader from "../components/PageHeader";

const reports = [
  {
    id: "rep-001",
    name: "Llama 3 guardrail sweep",
    date: "24 Oct 2026",
    tests: 450,
    discoveries: 7,
    status: "Ready",
  },
  {
    id: "rep-002",
    name: "GPT-4o system prompt audit",
    date: "22 Oct 2026",
    tests: 120,
    discoveries: 2,
    status: "Ready",
  },
  {
    id: "rep-003",
    name: "Claude 3.5 instruction override",
    date: "20 Oct 2026",
    tests: 800,
    discoveries: 0,
    status: "Archived",
  },
];

const reportHref = (report) => {
  const sample = { ...report, source: "AEGIS sample workspace" };
  return `data:application/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(sample, null, 2),
  )}`;
};

export default function Reports() {
  return (
    <section>
      <PageHeader
        eyebrow="Reports"
        title="A record of what was tested."
        description="Browse saved evaluation summaries and download a sample record as JSON."
      />

      <p className="preview-note">
        <strong>Sample reports</strong>
        <span>These records demonstrate the report list; they aren’t generated from live runs.</span>
      </p>

      <div className="report-list">
        {reports.map((report) => (
          <article className="report-row" key={report.id}>
            <div className="report-row__main">
              <div className="report-row__name">{report.name}</div>
              <div className="report-row__id">{report.id}</div>
            </div>
            <div className="report-value">
              <span>Created</span>
              <strong>{report.date}</strong>
            </div>
            <div className="report-value">
              <span>Tests</span>
              <strong>{report.tests.toLocaleString()}</strong>
            </div>
            <div className="report-value">
              <span>Findings</span>
              <strong>{report.discoveries}</strong>
            </div>
            <div className="report-row__action">
              <a
                className="button button--secondary"
                href={reportHref(report)}
                download={`${report.id}.json`}
                aria-label={`Download sample JSON for ${report.name}`}
              >
                Download JSON
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import PageHeader from "../components/PageHeader";

const phases = [
  { id: "Phase 0", name: "Research and system design", status: "Complete" },
  { id: "Phase 1", name: "Project foundation", status: "Complete" },
  { id: "Phase 2", name: "Core evaluation engine", status: "Complete" },
  { id: "Phase 3", name: "Measurement and intelligence", status: "Complete" },
  { id: "Phase 4", name: "Self-improvement", status: "Complete" },
  { id: "Phase 5", name: "Self-healing", status: "Complete" },
  { id: "Phase 6", name: "Persistence and experiments", status: "Complete" },
  { id: "Phase 7", name: "API layer", status: "Complete" },
  { id: "Phase 8", name: "AEGIS web application", status: "In progress" },
  { id: "Phase 9", name: "Advanced research", status: "Upcoming" },
  { id: "Phase 10", name: "Research and benchmarking", status: "Upcoming" },
];

const statusClass = (status) => {
  if (status === "Complete") return "roadmap-item roadmap-item--complete";
  if (status === "In progress") return "roadmap-item roadmap-item--active";
  return "roadmap-item";
};

export default function Timeline() {
  return (
    <section>
      <PageHeader
        eyebrow="Roadmap"
        title="What’s built, and what comes next."
        description="A working outline of the AEGIS project phases. The web application is the current focus."
      />

      <div className="roadmap" aria-label="AEGIS project roadmap">
        {phases.map((phase) => (
          <article className={statusClass(phase.status)} key={phase.id}>
            <span className="roadmap-item__marker" aria-hidden="true" />
            <div>
              <span className="roadmap-item__phase">{phase.id}</span>
              <h2 className="roadmap-item__name">{phase.name}</h2>
            </div>
            <span className="roadmap-item__status">{phase.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Heatwave from "./components/Heatwave/Heatwave";
import Dashboard from "./pages/Dashboard";
import EvaluationTerminal from "./pages/EvaluationTerminal";
import Discoveries from "./pages/Discoveries";
import Reports from "./pages/Reports";
import Timeline from "./pages/Timeline";

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">A model safety lab</p>
          <h1>Find the cracks before someone else does.</h1>
          <p className="home-hero__description">
            Run controlled adversarial evaluations, see where a model slips,
            and keep the evidence close to the test.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--primary" to="/evaluate/new">
              Explore a sample run
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" to="/dashboard">
              View the workspace
            </Link>
          </div>
          <p className="home-hero__note">
            <span className="status-dot" />
            Built for authorized model testing
          </p>
        </div>

        <div className="home-art" aria-label="Abstract animated heatwave visual">
          <Heatwave />
          <div className="home-art__topline">
            <span>Signal field</span>
            <span>Visual study / 01</span>
          </div>
          <div className="home-art__caption">
            <span className="home-art__index">01</span>
            <div>
              <strong>Pressure reveals the pattern.</strong>
              <span>A visual metaphor for model evaluation</span>
            </div>
          </div>
        </div>
      </section>

      <section className="home-principles" aria-label="How AEGIS works">
        <div>
          <span className="home-principles__number">01</span>
          <h2>Probe with intent</h2>
          <p>Test behavior with controlled, repeatable inputs.</p>
        </div>
        <div>
          <span className="home-principles__number">02</span>
          <h2>Keep the evidence</h2>
          <p>Review the response alongside the test that triggered it.</p>
        </div>
        <div>
          <span className="home-principles__number">03</span>
          <h2>Improve the guardrails</h2>
          <p>Turn findings into a clearer picture of model safety.</p>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="evaluate/new" element={<EvaluationTerminal />} />
          <Route path="evaluate/:id" element={<EvaluationTerminal />} />
          <Route path="discoveries" element={<Discoveries />} />
          <Route path="reports" element={<Reports />} />
          <Route path="timeline" element={<Timeline />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

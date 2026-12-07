import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import GradientASCII from "./components/GradientASCII/GradientASCII";
import Dashboard from "./pages/Dashboard";
import EvaluationTerminal from "./pages/EvaluationTerminal";

function Home() {
  return (
    <div className="col-span-12 flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-full h-[400px] relative border border-ink mb-8 cursor-crosshair">
        <GradientASCII
          colors={["#111111", "#f4f1ea", "#555555", "#c1121f"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          lightMode={true}
          mouseInteraction={true}
          scrambleRadius={0.15}
          clickEffect="wave"
          intro={true}
        />
      </div>
      <h2 className="text-5xl text-center max-w-3xl leading-tight">
        Autonomous Evaluation & Guardrail Intelligence System
      </h2>
      <p className="mt-4 text-xl text-ink-light text-center">
        An autonomous LLM red-teaming platform for authorized security testing.
      </p>
    </div>
  );
}

function Placeholder({ title }) {
  return (
    <div className="col-span-12">
      <h2 className="text-4xl border-b-2 border-ink pb-2 mb-4">{title}</h2>
      <p className="text-lg text-ink-light">Component under construction.</p>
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
          <Route
            path="discoveries"
            element={<Placeholder title="Discoveries" />}
          />
          <Route path="reports" element={<Placeholder title="Reports" />} />
          <Route path="timeline" element={<Placeholder title="Timeline" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

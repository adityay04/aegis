import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex justify-between items-center px-8 py-4 border-b-2 border-ink">
        <h1 className="text-3xl tracking-tighter mb-0">AEGIS</h1>
        <nav>
          <ul className="flex gap-8 font-mono font-bold text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/evaluate/new">Evaluate</Link></li>
            <li><Link to="/discoveries">Discoveries</Link></li>
            <li><Link to="/reports">Reports</Link></li>
            <li><Link to="/timeline">Timeline</Link></li>
          </ul>
        </nav>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-4 p-8 max-w-[1400px] w-full mx-auto">
        <Outlet />
      </main>

      <footer className="border-t border-border px-8 py-4 text-center text-xs text-ink-light">
        Autonomous Evaluation & Guardrail Intelligence System
      </footer>
    </div>
  );
}
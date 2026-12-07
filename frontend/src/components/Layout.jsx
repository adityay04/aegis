import { Link, Outlet, useLocation } from "react-router-dom";

const NavLink = ({ to, children, active }) => {
  const isActive = to === "/"
    ? active === "/"
    : to === "/evaluate/new"
      ? active.startsWith("/evaluate")
      : active === to || active.startsWith(`${to}/`);

  return (
    <li>
      <Link
        to={to}
        aria-current={isActive ? "page" : undefined}
        className="primary-nav__link"
      >
        <span>{children}</span>
        <span aria-hidden="true" className="primary-nav__hover-label">
          {children}
        </span>
      </Link>
    </li>
  );
};

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="brand">
            AEGIS
          </Link>

          <nav aria-label="Primary navigation">
            <ul className="primary-nav">
              <NavLink to="/" active={pathname}>Home</NavLink>
              <NavLink to="/dashboard" active={pathname}>Dashboard</NavLink>
              <NavLink to="/evaluate/new" active={pathname}>Evaluations</NavLink>
              <NavLink to="/discoveries" active={pathname}>Discoveries</NavLink>
              <NavLink to="/reports" active={pathname}>Reports</NavLink>
              <NavLink to="/timeline" active={pathname}>Roadmap</NavLink>
            </ul>
          </nav>

          <div className="workspace-flag">
            <span className="workspace-flag__dot" />
            <span>Sample workspace</span>
          </div>
        </div>
      </header>

      <main className="main-shell">
        <div key={pathname} className="route-page">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span>AEGIS</span>
          <span>For responsible, authorized testing</span>
        </div>
      </footer>
    </div>
  );
}

import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="layout">
      {/* Header / Navigation */}
      <header className="header">
        <div className="header-inner">
          {/* Logo */}
          <div className="logo">The Analytics</div>

          {/* Left Menu */}
          <nav className="nav">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Blog
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Contact
            </NavLink>

            <NavLink
              to="/privacy"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Privacy
            </NavLink>

            <NavLink
              to="/terms"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Terms
            </NavLink>
          </nav>

          {/* Right Menu (Authentication) */}
          <div className="nav-right">
            <NavLink
              to="/signin"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Sign in
            </NavLink>

            <NavLink
              to="/signup"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Sign up
            </NavLink>
          </div>
        </div>
      </header>

      {/* Page Content */}
      <main className="main">
        <div className="main-inner">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          © {new Date().getFullYear()} The Analytics
        </div>
      </footer>
    </div>
  );
}

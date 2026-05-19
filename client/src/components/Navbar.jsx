import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Navbar Component
 * Auth-aware navigation with responsive design
 */
const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar" id="main-navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📋</span>
          ComplainHub
        </Link>

        <div className="navbar-links">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={isActive("/dashboard")} id="nav-dashboard">Dashboard</Link>
              <Link to="/complaints" className={isActive("/complaints")} id="nav-complaints">Complaints</Link>
              <Link to="/complaints/new" className={isActive("/complaints/new")} id="nav-new-complaint">+ New</Link>
              <span style={{ color: "var(--text-muted)", fontSize: "0.85rem", padding: "0 8px" }}>
                {user?.name}
              </span>
              <button onClick={logout} className="nav-link btn-logout" id="nav-logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive("/login")} id="nav-login">Login</Link>
              <Link to="/register" className="nav-link btn-accent" id="nav-register">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

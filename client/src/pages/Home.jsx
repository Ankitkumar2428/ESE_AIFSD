import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Home Page
 * Landing page with hero section
 */
const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page-container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "calc(100vh - 64px)" }}>
      <div style={{ textAlign: "center", maxWidth: "700px" }} className="animate-in">
        <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>📋</div>
        <h1 style={{
          fontSize: "3rem", fontWeight: "800", lineHeight: "1.2", marginBottom: "1rem",
          background: "var(--accent-gradient)", WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent", backgroundClip: "text",
        }}>
          AI-Powered Complaint Management
        </h1>
        <p style={{ fontSize: "1.15rem", color: "var(--text-secondary)", lineHeight: "1.7", marginBottom: "2rem" }}>
          Register complaints, track their progress, and get instant AI-powered analysis
          including priority detection, department recommendations, and automated responses.
        </p>

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="btn btn-primary" id="btn-hero-dashboard" style={{ padding: "14px 32px", fontSize: "1.05rem" }}>
                Go to Dashboard →
              </Link>
              <Link to="/complaints/new" className="btn btn-secondary" id="btn-hero-new" style={{ padding: "14px 32px", fontSize: "1.05rem" }}>
                Register Complaint
              </Link>
            </>
          ) : (
            <>
              <Link to="/register" className="btn btn-primary" id="btn-hero-register" style={{ padding: "14px 32px", fontSize: "1.05rem" }}>
                Get Started →
              </Link>
              <Link to="/login" className="btn btn-secondary" id="btn-hero-login" style={{ padding: "14px 32px", fontSize: "1.05rem" }}>
                Sign In
              </Link>
            </>
          )}
        </div>

        {/* Features */}
        <div className="stats-grid" style={{ marginTop: "4rem", textAlign: "left" }}>
          <div className="stat-card">
            <div className="stat-icon purple">🤖</div>
            <div className="stat-info">
              <h3 style={{ fontSize: "1rem" }}>AI Analysis</h3>
              <p>Smart priority & department detection</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">📊</div>
            <div className="stat-info">
              <h3 style={{ fontSize: "1rem" }}>Track Status</h3>
              <p>Real-time complaint tracking</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue">🔒</div>
            <div className="stat-info">
              <h3 style={{ fontSize: "1rem" }}>Secure Auth</h3>
              <p>JWT protected endpoints</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow">⚡</div>
            <div className="stat-info">
              <h3 style={{ fontSize: "1rem" }}>Fast Response</h3>
              <p>Automated reply generation</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

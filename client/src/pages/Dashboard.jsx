import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { complaintsAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import ComplaintCard from "../components/ComplaintCard";
import Loader from "../components/Loader";

/**
 * Dashboard Page
 * Overview with stats and recent complaints
 */
const Dashboard = () => {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await complaintsAPI.getAll();
      setComplaints(res.data.data);
    } catch (err) {
      console.error("Failed to fetch complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "Pending").length,
    inProgress: complaints.filter(c => c.status === "In Progress").length,
    resolved: complaints.filter(c => c.status === "Resolved").length,
    rejected: complaints.filter(c => c.status === "Rejected").length,
  };

  if (loading) return <Loader message="Loading dashboard..." />;

  return (
    <div className="page-container">
      <div className="page-header animate-in">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.name}! Here's your complaint overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid animate-in animate-in-delay-1">
        <div className="stat-card" id="stat-total">
          <div className="stat-icon purple">📋</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Complaints</p>
          </div>
        </div>
        <div className="stat-card" id="stat-pending">
          <div className="stat-icon yellow">⏳</div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card" id="stat-progress">
          <div className="stat-icon blue">🔄</div>
          <div className="stat-info">
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>
        <div className="stat-card" id="stat-resolved">
          <div className="stat-icon green">✅</div>
          <div className="stat-info">
            <h3>{stats.resolved}</h3>
            <p>Resolved</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }} className="animate-in animate-in-delay-2">
        <Link to="/complaints/new" className="btn btn-primary" id="btn-new-complaint">
          ➕ New Complaint
        </Link>
        <Link to="/complaints" className="btn btn-secondary" id="btn-view-all">
          📋 View All
        </Link>
      </div>

      {/* Recent Complaints */}
      <div className="animate-in animate-in-delay-3">
        <h2 style={{ fontSize: "1.25rem", fontWeight: "700", marginBottom: "1rem" }}>
          Recent Complaints
        </h2>
        {complaints.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No Complaints Yet</h3>
            <p>Start by registering your first complaint.</p>
            <Link to="/complaints/new" className="btn btn-primary" style={{ marginTop: "1rem" }}>
              Register Complaint
            </Link>
          </div>
        ) : (
          <div className="complaint-grid">
            {complaints.slice(0, 6).map(c => (
              <ComplaintCard key={c._id} complaint={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

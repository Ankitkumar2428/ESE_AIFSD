import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { complaintsAPI, aiAPI } from "../services/api";
import StatusBadge from "../components/StatusBadge";
import AIAnalysisPanel from "../components/AIAnalysisPanel";
import Loader from "../components/Loader";

const STATUSES = ["Pending", "In Progress", "Resolved", "Rejected"];

/**
 * ComplaintDetail Page
 * View full complaint details, update status, view AI analysis
 */
const ComplaintDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => { fetchComplaint(); }, [id]);

  const fetchComplaint = async () => {
    try {
      const res = await complaintsAPI.getById(id);
      setComplaint(res.data.data);
    } catch (err) {
      setError("Complaint not found.");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus) => {
    setUpdating(true);
    setError("");
    try {
      const res = await complaintsAPI.update(id, { status: newStatus });
      setComplaint(res.data.data);
      setSuccessMsg("Status updated successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setError("Failed to update status.");
    } finally {
      setUpdating(false);
    }
  };

  const handleReanalyze = async () => {
    setAnalyzing(true);
    setError("");
    try {
      const res = await aiAPI.analyze({
        title: complaint.title,
        description: complaint.description,
        category: complaint.category,
        location: complaint.location,
        name: complaint.name,
      });
      // Save AI analysis to complaint
      await complaintsAPI.update(id, {});
      setComplaint(prev => ({ ...prev, aiAnalysis: res.data.data }));
      setSuccessMsg("AI analysis completed!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      setError("AI analysis failed. Please try again.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this complaint?")) return;
    setDeleting(true);
    try {
      await complaintsAPI.delete(id);
      navigate("/complaints");
    } catch (err) {
      setError("Failed to delete complaint.");
      setDeleting(false);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-IN", {
      day: "numeric", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  };

  if (loading) return <Loader message="Loading complaint details..." />;
  if (!complaint) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-icon">❌</div>
          <h3>Complaint Not Found</h3>
          <button onClick={() => navigate("/complaints")} className="btn btn-primary" style={{ marginTop: "1rem" }}>
            Back to Complaints
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }} className="animate-in">
        <div>
          <button onClick={() => navigate("/complaints")} className="btn btn-secondary btn-sm" style={{ marginBottom: "0.75rem" }}>
            ← Back
          </button>
          <h1 style={{ fontSize: "1.5rem", fontWeight: "800" }}>{complaint.title}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.5rem" }}>
            <StatusBadge status={complaint.status} />
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              {formatDate(complaint.createdAt)}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={handleReanalyze} disabled={analyzing} className="btn btn-secondary btn-sm" id="btn-reanalyze">
            {analyzing ? "Analyzing..." : "🤖 Re-Analyze"}
          </button>
          <button onClick={handleDelete} disabled={deleting} className="btn btn-danger btn-sm" id="btn-delete">
            {deleting ? "Deleting..." : "🗑️ Delete"}
          </button>
        </div>
      </div>

      {successMsg && <div className="alert alert-success">✅ {successMsg}</div>}
      {error && <div className="alert alert-error">⚠️ {error}</div>}

      <div className="detail-grid">
        {/* Left: Complaint Details */}
        <div className="animate-in animate-in-delay-1">
          <div className="card" style={{ marginBottom: "1.5rem" }}>
            <div className="detail-section">
              <h2>📋 Complaint Details</h2>
              <div className="detail-field">
                <label>Description</label>
                <p>{complaint.description}</p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <div className="detail-field">
                  <label>Category</label>
                  <p>📁 {complaint.category}</p>
                </div>
                <div className="detail-field">
                  <label>Location</label>
                  <p>📍 {complaint.location}</p>
                </div>
                <div className="detail-field">
                  <label>Complainant</label>
                  <p>👤 {complaint.name}</p>
                </div>
                <div className="detail-field">
                  <label>Email</label>
                  <p>✉️ {complaint.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Status Update */}
          <div className="card">
            <div className="detail-section">
              <h2>🔄 Update Status</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {STATUSES.map(s => (
                  <button
                    key={s}
                    className={`btn btn-sm ${complaint.status === s ? "btn-primary" : "btn-secondary"}`}
                    onClick={() => handleStatusUpdate(s)}
                    disabled={updating || complaint.status === s}
                    id={`btn-status-${s.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: AI Analysis */}
        <div className="animate-in animate-in-delay-2">
          {complaint.aiAnalysis?.priority ? (
            <AIAnalysisPanel analysis={complaint.aiAnalysis} />
          ) : (
            <div className="card" style={{ textAlign: "center", padding: "2rem" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🤖</div>
              <h3 style={{ marginBottom: "0.5rem" }}>No AI Analysis Yet</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>
                Run AI analysis to get priority, department, and summary.
              </p>
              <button onClick={handleReanalyze} disabled={analyzing} className="btn btn-primary">
                {analyzing ? "Analyzing..." : "Run AI Analysis"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;

import { useNavigate } from "react-router-dom";
import StatusBadge, { PriorityBadge } from "./StatusBadge";

/**
 * ComplaintCard Component
 * Displays complaint preview in card format
 */
const ComplaintCard = ({ complaint }) => {
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric", month: "short", year: "numeric",
    });
  };

  return (
    <div
      className="complaint-card animate-in"
      id={`complaint-card-${complaint._id}`}
      onClick={() => navigate(`/complaints/${complaint._id}`)}
    >
      <div className="complaint-card-header">
        <h3>{complaint.title}</h3>
        <StatusBadge status={complaint.status} />
      </div>

      <p className="complaint-card-desc">{complaint.description}</p>

      <div className="complaint-card-meta">
        <span className="meta-item">📁 {complaint.category}</span>
        <span className="meta-item">📍 {complaint.location}</span>
        <span className="meta-item">👤 {complaint.name}</span>
      </div>

      <div className="complaint-card-footer">
        <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
          {formatDate(complaint.createdAt)}
        </span>
        {complaint.aiAnalysis?.priority && (
          <PriorityBadge priority={complaint.aiAnalysis.priority} />
        )}
      </div>
    </div>
  );
};

export default ComplaintCard;

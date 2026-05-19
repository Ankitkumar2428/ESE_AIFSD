/**
 * StatusBadge Component
 * Color-coded status indicator
 */
const StatusBadge = ({ status }) => {
  const getClass = () => {
    switch (status) {
      case "Pending": return "badge badge-pending";
      case "In Progress": return "badge badge-progress";
      case "Resolved": return "badge badge-resolved";
      case "Rejected": return "badge badge-rejected";
      default: return "badge badge-pending";
    }
  };

  const getDot = () => {
    switch (status) {
      case "Pending": return "🟡";
      case "In Progress": return "🔵";
      case "Resolved": return "🟢";
      case "Rejected": return "🔴";
      default: return "⚪";
    }
  };

  return <span className={getClass()}>{getDot()} {status}</span>;
};

/**
 * PriorityBadge Component
 */
export const PriorityBadge = ({ priority }) => {
  const getClass = () => {
    switch (priority?.toLowerCase()) {
      case "low": return "badge badge-priority-low";
      case "medium": return "badge badge-priority-medium";
      case "high": return "badge badge-priority-high";
      case "critical": return "badge badge-priority-critical";
      default: return "badge";
    }
  };

  return priority ? <span className={getClass()}>⚡ {priority}</span> : null;
};

export default StatusBadge;

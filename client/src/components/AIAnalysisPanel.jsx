import { PriorityBadge } from "./StatusBadge";

/**
 * AIAnalysisPanel Component
 * Displays AI analysis results with glassmorphism styling
 */
const AIAnalysisPanel = ({ analysis }) => {
  if (!analysis || (!analysis.priority && !analysis.department)) {
    return null;
  }

  return (
    <div className="ai-panel" id="ai-analysis-panel">
      <div className="ai-panel-header">
        <span style={{ fontSize: "1.25rem" }}>🤖</span>
        <h3>AI Analysis Results</h3>
      </div>

      <div className="ai-panel-grid">
        <div className="ai-item">
          <div className="ai-item-label">Priority Level</div>
          <div className="ai-item-value">
            <PriorityBadge priority={analysis.priority} />
          </div>
        </div>

        <div className="ai-item">
          <div className="ai-item-label">Recommended Department</div>
          <div className="ai-item-value">🏛️ {analysis.department}</div>
        </div>

        <div className="ai-item full-width">
          <div className="ai-item-label">Complaint Summary</div>
          <div className="ai-item-value">{analysis.summary}</div>
        </div>

        <div className="ai-item full-width">
          <div className="ai-item-label">Auto-Generated Response</div>
          <div className="ai-item-value" style={{ fontStyle: "italic", opacity: 0.9 }}>
            {analysis.autoResponse}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAnalysisPanel;

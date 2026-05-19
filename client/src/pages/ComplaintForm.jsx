import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { complaintsAPI } from "../services/api";
import AIAnalysisPanel from "../components/AIAnalysisPanel";

const CATEGORIES = [
  "Water Supply", "Electricity", "Sanitation", "Roads & Infrastructure",
  "Public Safety", "Noise Pollution", "Garbage Collection", "Public Transport", "Other",
];

/**
 * ComplaintForm Page
 * Register a new complaint with AI analysis
 */
const ComplaintForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "", email: "", title: "", description: "", category: "", location: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
    setServerError("");
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errs.email = "Invalid email";
    if (!formData.title.trim()) errs.title = "Title is required";
    else if (formData.title.trim().length < 5) errs.title = "Title must be at least 5 characters";
    if (!formData.description.trim()) errs.description = "Description is required";
    else if (formData.description.trim().length < 10) errs.description = "Description must be at least 10 characters";
    if (!formData.category) errs.category = "Category is required";
    if (!formData.location.trim()) errs.location = "Location is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerError("");

    try {
      const res = await complaintsAPI.create(formData);
      setSuccess(true);
      setAiAnalysis(res.data.data.aiAnalysis);
      // Auto redirect after 5 seconds
      setTimeout(() => navigate("/complaints"), 5000);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to submit complaint";
      const fieldErrors = err.response?.data?.errors;
      if (fieldErrors) {
        const errs = {};
        fieldErrors.forEach(e => { errs[e.field] = e.message; });
        setErrors(errs);
      } else {
        setServerError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="page-container">
        <div className="card-glass animate-in" style={{ maxWidth: "700px", margin: "2rem auto", textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.5rem" }}>
            Complaint Submitted Successfully!
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
            Your complaint has been registered and analyzed by our AI system.
          </p>
          {aiAnalysis && <AIAnalysisPanel analysis={aiAnalysis} />}
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "1.5rem" }}>
            <button onClick={() => navigate("/complaints")} className="btn btn-primary" id="btn-view-complaints">
              View All Complaints
            </button>
            <button onClick={() => { setSuccess(false); setFormData({ name: "", email: "", title: "", description: "", category: "", location: "" }); setAiAnalysis(null); }} className="btn btn-secondary" id="btn-new-another">
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header animate-in">
        <h1>Register Complaint</h1>
        <p>Fill in the details below to submit your complaint</p>
      </div>

      <div className="card-glass animate-in animate-in-delay-1" style={{ maxWidth: "700px" }}>
        {serverError && <div className="alert alert-error">⚠️ {serverError}</div>}

        <form onSubmit={handleSubmit} id="complaint-form">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-name">Full Name</label>
              <input type="text" id="complaint-name" name="name" className="form-input"
                placeholder="Rahul Kumar" value={formData.name} onChange={handleChange} />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-email">Email Address</label>
              <input type="email" id="complaint-email" name="email" className="form-input"
                placeholder="rahul@gmail.com" value={formData.email} onChange={handleChange} />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="complaint-title">Complaint Title</label>
            <input type="text" id="complaint-title" name="title" className="form-input"
              placeholder="Water Leakage Issue" value={formData.title} onChange={handleChange} />
            {errors.title && <p className="form-error">{errors.title}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="complaint-description">Description</label>
            <textarea id="complaint-description" name="description" className="form-textarea"
              placeholder="Describe your complaint in detail..." value={formData.description} onChange={handleChange} />
            {errors.description && <p className="form-error">{errors.description}</p>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-category">Category</label>
              <select id="complaint-category" name="category" className="form-select"
                value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="form-error">{errors.category}</p>}
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-location">Location</label>
              <input type="text" id="complaint-location" name="location" className="form-input"
                placeholder="Ghaziabad" value={formData.location} onChange={handleChange} />
              {errors.location && <p className="form-error">{errors.location}</p>}
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={loading} id="complaint-submit">
            {loading ? "🤖 Submitting & Analyzing..." : "📋 Submit Complaint"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintForm;

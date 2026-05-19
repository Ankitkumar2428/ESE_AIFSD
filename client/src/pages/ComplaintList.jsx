import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { complaintsAPI } from "../services/api";
import ComplaintCard from "../components/ComplaintCard";
import Loader from "../components/Loader";

const CATEGORIES = [
  "All", "Water Supply", "Electricity", "Sanitation", "Roads & Infrastructure",
  "Public Safety", "Noise Pollution", "Garbage Collection", "Public Transport", "Other",
];

/**
 * ComplaintList Page
 * View all complaints with filtering and search
 */
const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => { fetchComplaints(); }, []);

  useEffect(() => { applyFilters(); }, [complaints, searchLocation, selectedCategory]);

  const fetchComplaints = async () => {
    try {
      const res = await complaintsAPI.getAll();
      setComplaints(res.data.data);
    } catch (err) {
      console.error("Failed to fetch:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...complaints];
    if (selectedCategory !== "All") {
      result = result.filter(c => c.category === selectedCategory);
    }
    if (searchLocation.trim()) {
      result = result.filter(c =>
        c.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }
    setFiltered(result);
  };

  if (loading) return <Loader message="Loading complaints..." />;

  return (
    <div className="page-container">
      <div className="page-header animate-in" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1>All Complaints</h1>
          <p>{filtered.length} complaint{filtered.length !== 1 ? "s" : ""} found</p>
        </div>
        <Link to="/complaints/new" className="btn btn-primary" id="btn-add-complaint">
          ➕ New Complaint
        </Link>
      </div>

      {/* Filters */}
      <div className="filters-bar animate-in animate-in-delay-1">
        <input
          type="text" className="form-input" id="search-location"
          placeholder="🔍 Search by location..."
          value={searchLocation} onChange={e => setSearchLocation(e.target.value)}
        />
        <select
          className="form-select" id="filter-category"
          value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Complaints Grid */}
      {filtered.length === 0 ? (
        <div className="empty-state animate-in animate-in-delay-2">
          <div className="empty-icon">🔍</div>
          <h3>No Complaints Found</h3>
          <p>
            {searchLocation || selectedCategory !== "All"
              ? "Try adjusting your filters."
              : "No complaints have been registered yet."}
          </p>
        </div>
      ) : (
        <div className="complaint-grid animate-in animate-in-delay-2">
          {filtered.map(c => <ComplaintCard key={c._id} complaint={c} />)}
        </div>
      )}
    </div>
  );
};

export default ComplaintList;

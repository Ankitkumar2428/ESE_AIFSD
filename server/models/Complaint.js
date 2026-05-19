const mongoose = require("mongoose");

/**
 * Complaint Schema
 * Stores user complaints with AI analysis results
 */
const ComplaintSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
    minlength: [2, "Name must be at least 2 characters"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    match: [
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please provide a valid email address",
    ],
  },
  title: {
    type: String,
    required: [true, "Complaint title is required"],
    trim: true,
    minlength: [5, "Title must be at least 5 characters"],
  },
  description: {
    type: String,
    required: [true, "Complaint description is required"],
    trim: true,
    minlength: [10, "Description must be at least 10 characters"],
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    enum: {
      values: [
        "Water Supply",
        "Electricity",
        "Sanitation",
        "Roads & Infrastructure",
        "Public Safety",
        "Noise Pollution",
        "Garbage Collection",
        "Public Transport",
        "Other",
      ],
      message: "{VALUE} is not a valid category",
    },
  },
  location: {
    type: String,
    required: [true, "Location is required"],
    trim: true,
  },
  status: {
    type: String,
    default: "Pending",
    enum: ["Pending", "In Progress", "Resolved", "Rejected"],
  },
  aiAnalysis: {
    priority: { type: String, default: null },
    department: { type: String, default: null },
    summary: { type: String, default: null },
    autoResponse: { type: String, default: null },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index for search by location
ComplaintSchema.index({ location: "text" });

module.exports = mongoose.model("Complaint", ComplaintSchema);

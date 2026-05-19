const express = require("express");
const router = express.Router();
const { analyzeComplaintAI } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// AI analysis route (requires authentication)
router.post("/analyze", protect, analyzeComplaintAI);

module.exports = router;

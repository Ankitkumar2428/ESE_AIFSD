const express = require("express");
const router = express.Router();
const {
  addComplaint,
  getComplaints,
  getComplaintById,
  updateComplaint,
  deleteComplaint,
  searchByLocation,
  filterByCategory,
} = require("../controllers/complaintController");
const { protect } = require("../middleware/authMiddleware");
const { validateComplaint } = require("../middleware/validate");

// All complaint routes require authentication
router.use(protect);

// Search & filter routes (must be before /:id to avoid conflict)
router.get("/search", searchByLocation);
router.get("/filter", filterByCategory);

// CRUD routes
router.route("/")
  .get(getComplaints)
  .post(validateComplaint, addComplaint);

router.route("/:id")
  .get(getComplaintById)
  .put(updateComplaint)
  .delete(deleteComplaint);

module.exports = router;

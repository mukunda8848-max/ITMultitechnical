const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  createEnquiry,
  getEnquiries,
  getEnquiryById,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");

// Public
router.post("/", createEnquiry);

// Admin-only (protected)
router.get("/admin/all", protect, getEnquiries);
router.get("/admin/:id", protect, getEnquiryById);
router.patch("/admin/:id", protect, updateEnquiryStatus);
router.delete("/admin/:id", protect, deleteEnquiry);

module.exports = router;
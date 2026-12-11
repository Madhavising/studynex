const express = require("express");
const router = express.Router();

const {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
  deleteContact,
} = require("../controllers/contactController");

// Use your existing JWT authentication and admin-role middleware.
// These exports should match the middleware in your application.

const {  protect, authorize } = require("../middleware/auth");

// Public route
router.post("/", createContact);

// Admin-only routes
router.get("/",  protect, authorize('admin'), getAllContacts);
router.get("/:id", protect, authorize('admin'), getContactById);
router.put("/:id", protect, authorize('admin'), updateContact);
router.delete("/:id", protect, authorize('admin'), deleteContact);

module.exports = router;
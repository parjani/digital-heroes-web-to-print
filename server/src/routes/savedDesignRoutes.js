const express = require("express");

const {
  getSavedDesigns,
  createSavedDesign,
  updateSavedDesign,
  deleteSavedDesign,
} = require("../controllers/savedDesignController");

const authenticateUser = require("../../middleware/authMiddleware");

const router = express.Router();

// Get customer's saved designs
router.get("/", authenticateUser, getSavedDesigns);

// Save a new design
router.post("/", authenticateUser, createSavedDesign);
router.put("/:id", authenticateUser, updateSavedDesign);
router.delete("/:id", authenticateUser, deleteSavedDesign);

module.exports = router;
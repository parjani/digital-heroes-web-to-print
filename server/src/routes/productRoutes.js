
const express = require("express");
const router = express.Router();

const authenticateUser = require("../../middleware/authMiddleware");

const {
  getProducts,
  getProductConfiguration,
  createProduct,
  updateProduct,
} = require("../controllers/productController");

// Get all active products
router.get("/", getProducts);

// Create product (admin only — authorization is checked in controller)
router.post("/", authenticateUser, createProduct);

// Get product configuration
router.get("/:id/configuration", getProductConfiguration);

// Update product (admin only)
router.put("/:id", authenticateUser, updateProduct);

module.exports = router;

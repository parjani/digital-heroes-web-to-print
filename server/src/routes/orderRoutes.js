
const express = require("express");

const {
  createOrder,
  getCustomerOrders,
  respondToProof,
  getAllOrders,
  getAdminOrderById,
  updateOrderStatus,
  uploadOrderProof,
  downloadInvoice,
  getCustomerOrderById,
  downloadProductionFile,
} = require("../controllers/orderController");

const authenticateUser = require("../../middleware/authMiddleware");
const adminMiddleware = require("../../middleware/adminMiddleware");
const router = express.Router();

// Get logged-in customer's orders
router.get("/", authenticateUser, getCustomerOrders);

// Create a new order
router.post("/", authenticateUser, createOrder);
// Customer approves proof or requests changes
router.patch("/:id/proof-response", authenticateUser, respondToProof);
// Get all orders (Admin only)
// Admin routes
router.get(
  "/admin",
  authenticateUser,
  adminMiddleware,
  getAllOrders
);

router.get(
  "/admin/:id",
  authenticateUser,
  adminMiddleware,
  getAdminOrderById
);

router.patch(
  "/admin/:id/status",
  authenticateUser,
  adminMiddleware,
  updateOrderStatus
);

// Admin uploads production proof
router.patch(
  "/admin/:id/proof",
  authenticateUser,
  adminMiddleware,
  uploadOrderProof
);

// Download invoice for a paid customer order
router.get("/:id/invoice", authenticateUser, downloadInvoice);
// Get one order belonging to the logged-in customer
router.get("/:id", authenticateUser, getCustomerOrderById);
// Admin downloads generated production PDF
router.get(
  "/admin/:id/production-file",
  authenticateUser,
  adminMiddleware,
  downloadProductionFile
);

module.exports = router;

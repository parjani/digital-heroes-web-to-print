
const express = require("express");
const router = express.Router();

const authenticateUser = require("../../middleware/authMiddleware");
const { getAdminCustomers, getAdminCustomerById, getAdminDashboard } = require("../controllers/adminController");

router.get("/customers", authenticateUser, getAdminCustomers);
router.get(
    "/customers/:id",
    authenticateUser,
    getAdminCustomerById
);
// Get admin dashboard statistics
router.get("/dashboard", authenticateUser, getAdminDashboard);
module.exports = router;

const express = require("express");
const router = express.Router();

const {
  applyLeave,
  getEmployeeLeaves,
  getAllLeaves,
  approveLeave,
  rejectLeave,
} = require("../controllers/leaveController");

// Employee
router.post("/apply", applyLeave);
router.get("/employee/:email", getEmployeeLeaves);

// Admin
router.get("/", getAllLeaves);
router.put("/approve/:id", approveLeave);
router.put("/reject/:id", rejectLeave);

module.exports = router;
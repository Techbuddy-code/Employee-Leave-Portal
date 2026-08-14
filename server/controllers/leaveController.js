const Leave = require("../models/Leave");

// Apply Leave
const applyLeave = async (req, res) => {
  try {
    const leave = new Leave(req.body);

    await leave.save();

    res.status(201).json({
      success: true,
      message: "Leave Applied Successfully",
      leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Employee Leaves
const getEmployeeLeaves = async (req, res) => {
  try {
    const { email } = req.params;

    const leaves = await Leave.find({
      employeeEmail: email,
    });

    res.status(200).json({
      success: true,
      count: leaves.length,
      leaves,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Leaves
const getAllLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find();

    res.status(200).json({
      success: true,
      count: leaves.length,
      leaves,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Approve Leave
const approveLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "Approved" },
      { new: true }
    );

    res.json({
      success: true,
      message: "Leave Approved",
      leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Reject Leave
const rejectLeave = async (req, res) => {
  try {
    const leave = await Leave.findByIdAndUpdate(
      req.params.id,
      { status: "Rejected" },
      { new: true }
    );

    res.json({
      success: true,
      message: "Leave Rejected",
      leave,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  applyLeave,
  getEmployeeLeaves,
  getAllLeaves,
  approveLeave,
  rejectLeave,
};
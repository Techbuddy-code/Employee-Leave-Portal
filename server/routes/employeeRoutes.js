console.log("employeeRoutes Loaded");

const express = require("express");
const router = express.Router();

const {
  registerEmployee,
  loginEmployee,
} = require("../controllers/employeeController");

// Register Employee
router.post("/register", registerEmployee);

// Login Employee
router.post("/login", loginEmployee);

router.get("/hello", (req, res) => {
  res.send("Hello Route Working");
});

module.exports = router;
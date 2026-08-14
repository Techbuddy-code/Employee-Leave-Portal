const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const employeeRoutes = require("./routes/employeeRoutes");
const leaveRoutes = require("./routes/leaveRoutes");


const app = express();
const PORT = 5000;

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/employees", employeeRoutes);
app.use("/api/leaves", leaveRoutes);



app.post("/test", (req, res) => {
  res.json({
    success: true,
    message: "POST Route Working"
  });
});

app.get("/check", (req, res) => {
  res.send("CHECK WORKING");
});

// Test Route
app.get("/", (req, res) => {
  res.send("Employee Leave Portal API is Running...");
});

// Start Server
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
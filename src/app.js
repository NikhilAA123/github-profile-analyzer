require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/db");
const githubRoutes = require("./routes/githubRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test Database Connection
db.query("SELECT 1")
  .then(() => {
    console.log("✅ Database Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ Database Connection Error:", err);
  });

// Health Check Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "GitHub Profile Analyzer API Running"
  });
});

// GitHub Routes
app.use("/api/github", githubRoutes);

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
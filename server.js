const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB Atlas
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Middleware to parse JSON and urlencoded bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static frontend files
const __dirnameValue = path.resolve();
app.use(express.static(path.join(__dirnameValue, "public")));

// Serve uploads folder as static files
app.use('/uploads', express.static(path.join(__dirnameValue, 'uploads')));

// API routes
app.use("/auth", authRoutes);
app.use("/payments", paymentRoutes);

// Default route — serve login page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirnameValue, "public", "login.html"));
});

app.listen(PORT, () => {
  console.log(`🚀 Bank Server running on http://localhost:${PORT}`);
});

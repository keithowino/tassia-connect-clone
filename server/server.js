const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import routes
const businessRoutes = require("./routes/businesses");
const authRoutes = require("./routes/auth");
const uploadRoutes = require("./routes/upload");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB - FIXED VERSION (no deprecated options)
mongoose
	.connect(process.env.MONGODB_URI)
	.then(() => console.log("✅ Connected to MongoDB Atlas"))
	.catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/businesses", businessRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);

// Home route
app.get("/", (req, res) => {
	res.json({ message: "Welcome to Tassia Business Hub API!" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
	console.log(`🚀 Server running on http://localhost:${PORT}`);
});

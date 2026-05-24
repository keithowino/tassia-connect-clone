const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { authMiddleware } = require("../middleware/auth");

// Register new user
router.post("/register", async (req, res) => {
	try {
		const { email, password, name, phone, role, business_id } = req.body;

		// Check if user already exists
		const existingUser = await User.findOne({ email });
		if (existingUser) {
			return res
				.status(400)
				.json({ success: false, error: "Email already registered" });
		}

		// Create new user
		const user = await User.create({
			email,
			password,
			name,
			phone,
			role: role || "user",
			business_id,
		});

		// Generate token
		const token = jwt.sign(
			{ id: user._id, email: user.email, role: user.role },
			process.env.JWT_SECRET,
			{ expiresIn: "30d" },
		);

		// Return user info (without password)
		res.status(201).json({
			success: true,
			token,
			user: {
				id: user._id,
				email: user.email,
				name: user.name,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Registration error:", error);
		res.status(400).json({ success: false, error: error.message });
	}
});

// Login user
router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body;

		// Find user by email
		const user = await User.findOne({ email });
		if (!user) {
			return res
				.status(401)
				.json({ success: false, error: "Invalid email or password" });
		}

		// Check password
		const isValidPassword = await user.comparePassword(password);
		if (!isValidPassword) {
			return res
				.status(401)
				.json({ success: false, error: "Invalid email or password" });
		}

		// Generate token
		const token = jwt.sign(
			{ id: user._id, email: user.email, role: user.role },
			process.env.JWT_SECRET,
			{ expiresIn: "30d" },
		);

		// Return user info (without password)
		res.json({
			success: true,
			token,
			user: {
				id: user._id,
				email: user.email,
				name: user.name,
				role: user.role,
			},
		});
	} catch (error) {
		console.error("Login error:", error);
		res.status(500).json({
			success: false,
			error: "Server error during login",
		});
	}
});

// Get current user (protected route example)
router.get("/me", authMiddleware, async (req, res) => {
	try {
		const user = await User.findById(req.user.id).select("-password");
		if (!user) {
			return res
				.status(404)
				.json({ success: false, error: "User not found" });
		}
		res.json({ success: true, user });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

module.exports = router;

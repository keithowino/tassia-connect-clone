const jwt = require("jsonwebtoken");

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
	try {
		const token = req.headers.authorization?.split(" ")[1];

		if (!token) {
			return res.status(401).json({
				success: false,
				error: "Access denied. No token provided.",
			});
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.user = decoded;
		next(); // This calls the next middleware/route handler
	} catch (error) {
		return res
			.status(401)
			.json({ success: false, error: "Invalid token." });
	}
};

// Middleware to check if user is admin
const adminOnly = (req, res, next) => {
	if (req.user.role !== "admin") {
		return res
			.status(403)
			.json({ success: false, error: "Admin access required." });
	}
	next();
};

// Middleware to check if user is owner or admin
const ownerOrAdmin = (req, res, next) => {
	if (req.user.role !== "admin" && req.user.role !== "business_owner") {
		return res
			.status(403)
			.json({ success: false, error: "Permission denied." });
	}
	next();
};

module.exports = { authMiddleware, adminOnly, ownerOrAdmin };

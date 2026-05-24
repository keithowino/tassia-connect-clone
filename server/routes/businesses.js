const express = require("express");
const router = express.Router();
const Business = require("../models/Business");

// GET all businesses (with optional search & filter)
router.get("/", async (req, res) => {
	try {
		const { search, category, location } = req.query;
		let query = {};

		// Build search query
		if (search) {
			query.$or = [
				{ name: { $regex: search, $options: "i" } },
				{ description: { $regex: search, $options: "i" } },
			];
		}

		// Filter by category
		if (category && category !== "all") {
			query.category = category;
		}

		// Filter by location
		if (location && location !== "all") {
			query.location_tag = location;
		}

		// Get businesses: premium first, then by creation date
		const businesses = await Business.find(query).sort({
			is_premium: -1,
			created_at: -1,
		});

		res.json({
			success: true,
			count: businesses.length,
			data: businesses,
		});
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

// GET single business by ID
router.get("/:id", async (req, res) => {
	try {
		const business = await Business.findById(req.params.id);

		if (!business) {
			return res
				.status(404)
				.json({ success: false, error: "Business not found" });
		}

		// Increment view count
		business.views += 1;
		await business.save();

		res.json({ success: true, data: business });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

// POST create new business (for business owners to register)
router.post("/", async (req, res) => {
	try {
		const business = await Business.create(req.body);
		res.status(201).json({ success: true, data: business });
	} catch (error) {
		res.status(400).json({ success: false, error: error.message });
	}
});

// PUT update business (admin or owner only - we'll add auth later)
router.put("/:id", async (req, res) => {
	try {
		const business = await Business.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true, runValidators: true },
		);

		if (!business) {
			return res
				.status(404)
				.json({ success: false, error: "Business not found" });
		}

		res.json({ success: true, data: business });
	} catch (error) {
		res.status(400).json({ success: false, error: error.message });
	}
});

// DELETE business
router.delete("/:id", async (req, res) => {
	try {
		const business = await Business.findByIdAndDelete(req.params.id);

		if (!business) {
			return res
				.status(404)
				.json({ success: false, error: "Business not found" });
		}

		res.json({ success: true, message: "Business deleted successfully" });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

// Enhanced search with proximity and keyword matching
router.get("/search/enhanced", async (req, res) => {
	try {
		const { q, category, location, lat, lng, radius } = req.query;
		let query = {};

		// Text search if query provided
		if (q && q.trim()) {
			query.$text = { $search: q };
		}

		// Category filter
		if (category && category !== "all") {
			query.category = category;
		}

		// Location filter
		if (location && location !== "all") {
			query.location_tag = location;
		}

		// Geo proximity search (if coordinates provided)
		let geoQuery = {};
		if (lat && lng && radius) {
			geoQuery = {
				coordinates: {
					$near: {
						$geometry: {
							type: "Point",
							coordinates: [parseFloat(lng), parseFloat(lat)],
						},
						$maxDistance: parseFloat(radius) * 1000, // km to meters
					},
				},
			};
		}

		const businesses = await Business.find({ ...query, ...geoQuery }).sort({
			is_premium: -1,
			views: -1,
		});

		res.json({ success: true, count: businesses.length, data: businesses });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

// GET businesses open now
router.get("/open-now", async (req, res) => {
	try {
		const currentDay = new Date().toLocaleDateString("en-US", {
			weekday: "lowercase",
		});
		const currentTime = new Date().toLocaleTimeString("en-US", {
			hour: "2-digit",
			minute: "2-digit",
			hour12: false,
		});

		const businesses = await Business.find({
			[`hours.${currentDay}.closed`]: { $ne: true },
			[`hours.${currentDay}.open`]: { $lte: currentTime },
			[`hours.${currentDay}.close`]: { $gte: currentTime },
		});

		res.json({ success: true, count: businesses.length, data: businesses });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

module.exports = router;

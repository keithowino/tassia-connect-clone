// routes/upload.js
const express = require("express");
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const router = express.Router();

// Configure Cloudinary (get free account at cloudinary.com)
cloudinary.config({
	cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
	api_key: process.env.CLOUDINARY_API_KEY,
	api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({
	storage,
	limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
	fileFilter: (req, file, cb) => {
		if (file.mimetype.startsWith("image/")) {
			cb(null, true);
		} else {
			cb(new Error("Only images allowed"));
		}
	},
});

// Upload single image
router.post("/image", upload.single("image"), async (req, res) => {
	try {
		const result = await new Promise((resolve, reject) => {
			const stream = cloudinary.uploader.upload_stream(
				{ folder: "tassia-connect-clone" },
				(error, result) => {
					if (error) reject(error);
					else resolve(result);
				},
			);
			stream.end(req.file.buffer);
		});

		res.json({ success: true, url: result.secure_url });
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
});

// Upload multiple images
router.post("/images", upload.array("images", 5), async (req, res) => {
	try {
		const uploadPromises = req.files.map((file) => {
			return new Promise((resolve, reject) => {
				const stream = cloudinary.uploader.upload_stream(
					{ folder: "tassia-connect-clone" },
					(error, result) => {
						if (error) reject(error);
						else resolve(result.secure_url);
					},
				);
				stream.end(file.buffer);
			});
		});

		const urls = await Promise.all(uploadPromises);
		res.json({ success: true, urls });
	} catch (error) {
		res.status(500).json({ success: true, error: error.message });
	}
});

module.exports = router;

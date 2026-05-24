// const mongoose = require("mongoose");

// const businessSchema = new mongoose.Schema({
// 	name: {
// 		type: String,
// 		required: [true, "Business name is required"],
// 		trim: true,
// 	},
// 	category: {
// 		type: String,
// 		required: [true, "Category is required"],
// 		enum: [
// 			"Food & Dining",
// 			"Retail & Shopping",
// 			"Services",
// 			"Health & Beauty",
// 			"Hardware & Construction",
// 			"Transport",
// 			"Education",
// 			"Other",
// 		],
// 	},
// 	description: {
// 		type: String,
// 		required: [true, "Description is required"],
// 		maxlength: 500,
// 	},
// 	phone: {
// 		type: String,
// 		required: [true, "Phone number is required"],
// 	},
// 	email: {
// 		type: String,
// 		trim: true,
// 		lowercase: true,
// 	},
// 	location_tag: {
// 		type: String,
// 		required: [true, "Location is required"],
// 		enum: [
// 			"Phase 1",
// 			"Phase 2",
// 			"Near Tassia Mall",
// 			"Fedha Estate",
// 			"Nyayo Estate",
// 			"Other",
// 		],
// 	},
// 	exact_location: {
// 		type: String,
// 		help: "Specific directions or landmarks",
// 	},
// 	image_url: {
// 		type: String,
// 		default: "https://via.placeholder.com/400x200?text=Tassia+Business",
// 	},
// 	is_premium: {
// 		type: Boolean,
// 		default: false,
// 	},
// 	opening_hours: {
// 		type: String,
// 		default: "Mon-Sun: 8am - 8pm",
// 	},
// 	created_at: {
// 		type: Date,
// 		default: Date.now,
// 	},
// 	views: {
// 		type: Number,
// 		default: 0,
// 	},
// });

// module.exports = mongoose.model("Business", businessSchema);

const mongoose = require("mongoose");

const businessHoursSchema = new mongoose.Schema({
	monday: { open: String, close: String, closed: Boolean },
	tuesday: { open: String, close: String, closed: Boolean },
	wednesday: { open: String, close: String, closed: Boolean },
	thursday: { open: String, close: String, closed: Boolean },
	friday: { open: String, close: String, closed: Boolean },
	saturday: { open: String, close: String, closed: Boolean },
	sunday: { open: String, close: String, closed: Boolean },
});

const businessSchema = new mongoose.Schema({
	name: { type: String, required: true, trim: true },
	category: {
		type: String,
		required: true,
		enum: [
			"Food & Dining",
			"Retail & Shopping",
			"Services",
			"Health & Beauty",
			"Hardware & Construction",
			"Transport",
			"Education",
			"Other",
		],
	},
	description: { type: String, required: true, maxlength: 500 },
	phone: { type: String, required: true },
	whatsapp: { type: String }, // NEW: Separate WhatsApp number
	email: { type: String, trim: true, lowercase: true },
	location_tag: {
		type: String,
		required: true,
		enum: [
			"Phase 1",
			"Phase 2",
			"Near Tassia Mall",
			"Fedha Estate",
			"Nyayo Estate",
			"Other",
		],
	},
	exact_location: { type: String },
	// NEW: Google Maps coordinates
	coordinates: {
		lat: { type: Number },
		lng: { type: Number },
	},
	image_url: {
		type: String,
		default: "https://via.placeholder.com/400x200?text=Tassia+Business",
	},
	images: [{ type: String }], // NEW: Multiple photos array
	is_premium: { type: Boolean, default: false },
	is_verified: { type: Boolean, default: false }, // NEW: Verified badge
	hours: { type: businessHoursSchema, default: () => ({}) },
	created_at: { type: Date, default: Date.now },
	views: { type: Number, default: 0 },
	// NEW: For search optimization
	search_keywords: [{ type: String }],
});

// Create text index for improved search
businessSchema.index({
	name: "text",
	description: "text",
	search_keywords: "text",
});

module.exports = mongoose.model("Business", businessSchema);

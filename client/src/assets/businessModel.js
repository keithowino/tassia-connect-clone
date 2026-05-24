// models/Business.js (This is the blueprint)
// This defines what data we save for each shop.

const BusinessSchema = {
	name: String, // e.g., "Kenya Power Restaurant"
	category: String, // e.g., "Food", "Hardware", "Salon"
	description: String, // e.g., "Best Ugali in Tassia Phase 2"
	phone: String,
	location_tag: String, // e.g., "Near Tassia Mall"
	image_url: String, // Link to a photo
	is_premium: Boolean, // If they paid for an ad
};

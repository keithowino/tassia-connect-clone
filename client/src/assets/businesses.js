// seedData.js - Run this once to add many businesses at once
const mongoose = require("mongoose");
require("dotenv").config();
const Business = require("./models/Business");

const tassiaBusinesses = [
	{
		name: "Tassia Greens Supermarket",
		category: "Retail & Shopping",
		description:
			"Your one-stop shop for fresh groceries, household items, and daily essentials. Best prices in Tassia Phase 1.",
		phone: "0712345678",
		location_tag: "Phase 1",
		exact_location: "Opposite Tassia Primary School",
		opening_hours: "Mon-Sun: 7am - 10pm",
		is_premium: true,
	},
	{
		name: "Smart Fundi Repairs",
		category: "Services",
		description:
			"Professional electronics repair, plumbing, and general home maintenance. Fast and reliable service.",
		phone: "0723456789",
		location_tag: "Phase 2",
		exact_location: "Near Tassia Stage",
		opening_hours: "Mon-Sat: 8am - 6pm",
	},
	{
		name: "Mama Mboga Fresh Produce",
		category: "Food & Dining",
		description:
			"Fresh vegetables, fruits, and indigenous greens delivered daily from the farm.",
		phone: "0734567890",
		location_tag: "Phase 1",
		exact_location: "Behind Tassia Mall",
		opening_hours: "Mon-Sun: 6am - 8pm",
	},
	{
		name: "Tassia Hardware & Builders",
		category: "Hardware & Construction",
		description:
			"Quality building materials, cement, iron sheets, and tools for your construction needs.",
		phone: "0745678901",
		location_tag: "Near Tassia Mall",
		exact_location: "Along Kangundo Road",
		opening_hours: "Mon-Sat: 7am - 6pm",
		is_premium: true,
	},
	{
		name: "Elegance Salon & Spa",
		category: "Health & Beauty",
		description:
			"Professional haircuts, braiding, makeup, and spa treatments. Walk-ins welcome.",
		phone: "0756789012",
		location_tag: "Phase 2",
		exact_location: "Tassia Plaza, 2nd Floor",
		opening_hours: "Mon-Sun: 8am - 8pm",
	},
	{
		name: "Tassia Pharmacy",
		category: "Health & Beauty",
		description:
			"Prescription medicines, over-the-counter drugs, and health consultations.",
		phone: "0767890123",
		location_tag: "Phase 1",
		exact_location: "Next to Equity Bank",
		opening_hours: "Mon-Sun: 24 hours",
		is_premium: true,
	},
	{
		name: "Quick Fix Cyber Cafe",
		category: "Services",
		description:
			"Printing, photocopying, laminating, passport photos, and internet access.",
		phone: "0778901234",
		location_tag: "Phase 2",
		exact_location: "Near Tassia Secondary",
		opening_hours: "Mon-Sat: 8am - 9pm",
	},
	{
		name: "Nyama Choma Zone",
		category: "Food & Dining",
		description:
			"Authentic Kenyan nyama choma, ugali, kachumbari, and cold drinks. Great ambiance!",
		phone: "0789012345",
		location_tag: "Phase 1",
		exact_location: "Behind the market",
		opening_hours: "Tue-Sun: 12pm - 11pm",
	},
	{
		name: "Kids Corner Academy",
		category: "Education",
		description:
			"Quality daycare and early childhood education for ages 2-6. Affordable fees.",
		phone: "0790123456",
		location_tag: "Fedha Estate",
		exact_location: "Fedha Plaza, Ground Floor",
		opening_hours: "Mon-Fri: 7am - 5pm",
	},
	{
		name: "Tassia Tuk Tuk Services",
		category: "Transport",
		description:
			"Reliable tuk-tuk transport within Tassia, Fedha, and Nyayo estates. Call for pickup.",
		phone: "0701234567",
		location_tag: "Phase 2",
		exact_location: "Tassia Stage",
		opening_hours: "Mon-Sun: 6am - 10pm",
		is_premium: true,
	},
];

async function seedDatabase() {
	try {
		await mongoose.connect(process.env.MONGODB_URI);
		console.log("Connected to MongoDB");

		// Clear existing data (optional)
		await Business.deleteMany({});
		console.log("Cleared existing businesses");

		// Insert new businesses
		const result = await Business.insertMany(tassiaBusinesses);
		console.log(
			`✅ Added ${result.length} businesses to Tassia Business Hub!`,
		);

		process.exit(0);
	} catch (error) {
		console.error("Error seeding database:", error);
		process.exit(1);
	}
}

seedDatabase();

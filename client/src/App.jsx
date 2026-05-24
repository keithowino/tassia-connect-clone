import React, { useState, useEffect } from "react";
import axios from "axios";
import ContactButtons from "./components/business/ContactButtons";
import BusinessForm from "./components/business/BusinessForm";
import FreeMap from "./components/common/FreeMap";
import { formatHours, isOpenNow } from "./utils/formatHours";
import LoginModal from "./components/auth/LoginModal";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = "http://localhost:5000/api";

function App() {
	const [businesses, setBusinesses] = useState([]);
	const [loading, setLoading] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [selectedCategory, setSelectedCategory] = useState("all");
	const [selectedLocation, setSelectedLocation] = useState("all");
	const [showAddForm, setShowAddForm] = useState(false);
	const [viewMode, setViewMode] = useState("list"); // 'list' or 'map'
	const [user, setUser] = useState(null);
	const [showLoginModal, setShowLoginModal] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		category: "Food & Dining",
		description: "",
		phone: "",
		location_tag: "Phase 1",
		exact_location: "",
		opening_hours: "Mon-Sun: 8am - 8pm",
	});

	// Fetch businesses from backend
	const fetchBusinesses = async () => {
		setLoading(true);
		try {
			const response = await axios.get(`${API_URL}/businesses`, {
				params: {
					search: searchTerm,
					category: selectedCategory,
					location: selectedLocation,
				},
			});
			setBusinesses(response.data.data);
			// setBusinesses([]);
		} catch (error) {
			console.error("Error fetching businesses:", error);
			alert(
				"Failed to load businesses. Please check if the backend is running.",
			);
		} finally {
			setLoading(false);
		}
	};

	// Add this with your other useEffects
	useEffect(() => {
		// Check for existing user session
		const token = localStorage.getItem("token");
		const savedUser = localStorage.getItem("user");

		if (token && savedUser) {
			setUser(JSON.parse(savedUser));
		}
	}, []);

	// Fetch when filters change
	useEffect(() => {
		fetchBusinesses();
	}, [searchTerm, selectedCategory, selectedLocation]);

	// Handle form input changes
	const handleInputChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
	};

	// Submit new business
	const handleSubmitBusiness = async (e) => {
		e.preventDefault();
		try {
			await axios.post(`${API_URL}/businesses`, formData);
			alert("Business added successfully!");
			setShowAddForm(false);
			setFormData({
				name: "",
				category: "Food & Dining",
				description: "",
				phone: "",
				location_tag: "Phase 1",
				exact_location: "",
				opening_hours: "Mon-Sun: 8am - 8pm",
			});
			fetchBusinesses(); // Refresh the list
		} catch (error) {
			console.error("Error adding business:", error);
			alert("Failed to add business. Please check all fields.");
		}
	};

	// Get unique categories for filter
	const categories = [
		"all",
		"Food & Dining",
		"Retail & Shopping",
		"Services",
		"Health & Beauty",
		"Hardware & Construction",
		"Transport",
		"Education",
	];
	const locations = [
		"all",
		"Phase 1",
		"Phase 2",
		"Near Tassia Mall",
		"Fedha Estate",
		"Nyayo Estate",
	];

	return (
		<div className="min-h-screen bg-gray-100">
			{/* Header */}
			<header className="bg-green-700 text-white p-4 shadow-lg sticky top-0 z-10">
				<div className="container mx-auto flex justify-between items-center flex-wrap gap-4">
					<h1 className="text-2xl font-bold">
						📍 Tassia Business Hub
					</h1>

					<div className="flex gap-3 items-center">
						{/* Add Business Button */}
						<button
							onClick={() => setShowAddForm(!showAddForm)}
							className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition"
						>
							{showAddForm
								? "✖ Close Form"
								: "+ Add Your Business"}
						</button>

						{/* User Menu */}
						{user ? (
							<div className="relative group">
								<button className="bg-green-600 px-3 py-2 rounded-lg flex items-center gap-2">
									👤 {user.name}
									<span className="text-xs">▼</span>
								</button>
								<div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg hidden group-hover:block">
									<div className="p-3 border-b">
										<p className="text-sm font-semibold text-gray-800">
											{user.name}
										</p>
										<p className="text-xs text-gray-500">
											{user.email}
										</p>
										{user.role === "business_owner" && (
											<span className="inline-block mt-1 bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">
												Business Owner
											</span>
										)}
									</div>
									<button
										onClick={() => {
											localStorage.removeItem("token");
											localStorage.removeItem("user");
											setUser(null);
										}}
										className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 rounded-b-lg"
									>
										Logout
									</button>
								</div>
							</div>
						) : (
							<button
								onClick={() => setShowLoginModal(true)}
								className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
							>
								👤 Business Login
							</button>
						)}
					</div>
				</div>
			</header>

			{/* Add Business Form */}
			{showAddForm && (
				<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
					<div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
						<BusinessForm
							onSuccess={() => {
								setShowAddForm(false);
								fetchBusinesses();
							}}
							onClose={() => setShowAddForm(false)}
						/>
					</div>
				</div>
			)}

			{/* Hero Section */}
			<section className="bg-gradient-to-r from-green-600 to-green-800 text-white p-8 text-center">
				<h2 className="text-3xl md:text-4xl font-bold mb-2">
					Welcome to Tassia Complex
				</h2>
				<p className="text-lg opacity-90">
					Discover the best businesses in Embakasi East, Nairobi
				</p>
			</section>

			{/* Filters */}
			<div className="bg-white shadow-md p-4 sticky top-16 z-10">
				<div className="container mx-auto">
					<div className="flex flex-col md:flex-row gap-4">
						<input
							type="text"
							placeholder="Search for a shop or service..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="flex-1 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
						/>
						<select
							value={selectedCategory}
							onChange={(e) =>
								setSelectedCategory(e.target.value)
							}
							className="md:w-48 border p-3 rounded-lg"
						>
							{categories.map((cat) => (
								<option key={cat} value={cat}>
									{cat === "all" ? "All Categories" : cat}
								</option>
							))}
						</select>
						<select
							value={selectedLocation}
							onChange={(e) =>
								setSelectedLocation(e.target.value)
							}
							className="md:w-48 border p-3 rounded-lg"
						>
							{locations.map((loc) => (
								<option key={loc} value={loc}>
									{loc === "all" ? "All Locations" : loc}
								</option>
							))}
						</select>
					</div>
				</div>
			</div>

			{/* map/list toggle */}
			<div className="container mx-auto px-4 mb-4">
				<div className="inline-flex gap-2 bg-white rounded-lg p-1 shadow-sm">
					<button
						onClick={() => setViewMode("list")}
						className={`px-4 py-2 rounded-lg transition ${
							viewMode === "list"
								? "bg-green-600 text-white"
								: "bg-gray-100 text-gray-700 hover:bg-gray-200"
						}`}
					>
						📋 List View
					</button>
					<button
						onClick={() => setViewMode("map")}
						className={`px-4 py-2 rounded-lg transition ${
							viewMode === "map"
								? "bg-green-600 text-white"
								: "bg-gray-100 text-gray-700 hover:bg-gray-200"
						}`}
					>
						🗺️ Map View
					</button>
				</div>
			</div>

			{/* Business Listings */}
			<main className="container mx-auto p-4">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-xl font-bold">
						{viewMode === "list"
							? "📍 Local Businesses Near You"
							: "🗺️ Business Map View"}
					</h2>
					<p className="text-sm text-gray-600">
						{businesses.length} businesses found
					</p>
				</div>

				{loading ? (
					<div className="text-center py-12">
						<div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-700"></div>
						<p className="mt-2 text-gray-600">
							Loading businesses...
						</p>
					</div>
				) : businesses.length === 0 ? (
					<div className="text-center py-12 bg-white rounded-lg">
						<p className="text-gray-500">
							No businesses found. Be the first to{" "}
							<button
								onClick={() => setShowAddForm(true)}
								className="text-green-600 underline"
							>
								add your business!
							</button>
						</p>
					</div>
				) : viewMode === "map" ? (
					<FreeMap
						businesses={businesses}
						onSelectBusiness={(business) => {
							// Optional: Scroll to business details or show modal
							console.log("Selected business:", business);
							alert(
								`📍 ${business.name}\n📞 ${business.phone}\n📍 ${business.location_tag}`,
							);
						}}
						height="500px"
					/>
				) : (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
						{businesses.map((business) => (
							<div
								key={business._id}
								className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
							>
								<div className="h-40 bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center text-white text-4xl">
									{business.category === "Food & Dining" &&
										"🍽️"}
									{business.category ===
										"Retail & Shopping" && "🛍️"}
									{business.category === "Services" && "🔧"}
									{business.category === "Health & Beauty" &&
										"💇"}
									{business.category ===
										"Hardware & Construction" && "🔨"}
									{!business.category && "🏪"}
								</div>
								<div className="p-4">
									<div className="flex justify-between items-start">
										<h3 className="font-bold text-lg">
											{business.name}
										</h3>
										{business.is_premium && (
											<span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-bold">
												⭐ Premium
											</span>
										)}
									</div>
									<span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1">
										{business.category}
									</span>
									<p className="text-gray-600 text-sm mt-2">
										{business.description}
									</p>
									<div className="mt-3 space-y-1 text-sm">
										<p className="flex items-center gap-2 text-gray-600">
											📞{" "}
											<a
												href={`tel:${business.phone}`}
												className="text-blue-600 hover:underline"
											>
												{business.phone}
											</a>
										</p>
										<p className="flex items-center gap-2 text-gray-600">
											📍 {business.location_tag}
											{business.exact_location &&
												` - ${business.exact_location}`}
										</p>
										{/* <p className="flex items-center gap-2 text-gray-600">
											🕐 {business.opening_hours}
										</p> */}
										<p className="flex items-center gap-2 text-gray-600">
											<span>🕐</span>
											{/* <span>
												{formatHours(business.hours)}
											</span> */}
											<span>
												{formatHours(
													business.hours,
													business.opening_hours,
												)}
											</span>
											{isOpenNow(business.hours) && (
												<span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full ml-2">
													Open Now
												</span>
											)}
										</p>
									</div>
									<ContactButtons
										phone={business.phone}
										whatsapp={business.whatsapp}
										businessName={business.name}
									/>
									{business.coordinates?.lat &&
										business.coordinates?.lng && (
											<button
												onClick={() =>
													setViewMode("map")
												}
												className="mt-2 w-full bg-purple-500 text-white py-2 rounded-lg text-sm hover:bg-purple-600 transition flex items-center justify-center gap-2"
											>
												🗺️ View on Map
											</button>
										)}
								</div>
							</div>
						))}
					</div>
				)}
			</main>

			{/* Footer */}
			<footer className="bg-gray-800 text-white text-center p-6 mt-8">
				<p>
					📍 Tassia Business Hub - Connecting Tassia Complex, Embakasi
					East
				</p>
				<p className="text-sm text-gray-400 mt-2">
					Support local businesses in your community
				</p>
			</footer>

			{/* Login Modal */}
			{showLoginModal && (
				<LoginModal
					onClose={() => setShowLoginModal(false)}
					onLoginSuccess={(userData) => {
						setUser(userData);
						setShowLoginModal(false);
					}}
				/>
			)}
		</div>
	);
}

export default App;

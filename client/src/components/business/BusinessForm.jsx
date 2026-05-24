// src/components/business/BusinessForm.jsx
import React, { useState } from "react";
import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = "http://localhost:5000/api";

const BusinessForm = ({ onSuccess, onClose }) => {
	const [formData, setFormData] = useState({
		name: "",
		category: "Food & Dining",
		description: "",
		phone: "",
		whatsapp: "",
		email: "",
		location_tag: "Phase 1",
		exact_location: "",
		coordinates: { lat: "", lng: "" },
		hours: {
			monday: { open: "09:00", close: "17:00", closed: false },
			tuesday: { open: "09:00", close: "17:00", closed: false },
			wednesday: { open: "09:00", close: "17:00", closed: false },
			thursday: { open: "09:00", close: "17:00", closed: false },
			friday: { open: "09:00", close: "17:00", closed: false },
			saturday: { open: "09:00", close: "14:00", closed: false },
			sunday: { open: "09:00", close: "14:00", closed: true },
		},
	});

	const [images, setImages] = useState([]);
	const [uploading, setUploading] = useState(false);
	const [locationMode, setLocationMode] = useState("manual");

	const handleChange = (e) => {
		const { name, value } = e.target;
		if (name.includes(".")) {
			const [parent, child] = name.split(".");
			setFormData((prev) => ({
				...prev,
				[parent]: { ...prev[parent], [child]: value },
			}));
		} else {
			setFormData((prev) => ({ ...prev, [name]: value }));
		}
	};

	const handleHourChange = (day, field, value) => {
		setFormData((prev) => ({
			...prev,
			hours: {
				...prev.hours,
				[day]: { ...prev.hours[day], [field]: value },
			},
		}));
	};

	const handleImageUpload = async (e) => {
		const files = Array.from(e.target.files);
		const formDataUpload = new FormData();
		files.forEach((file) => formDataUpload.append("images", file));

		setUploading(true);
		try {
			const response = await axios.post(
				`${API_URL}/upload/images`,
				formDataUpload,
				{
					headers: { "Content-Type": "multipart/form-data" },
				},
			);
			setImages((prev) => [...prev, ...response.data.urls]);
		} catch (error) {
			console.error("Upload failed:", error);
			alert("Image upload failed");
		} finally {
			setUploading(false);
		}
	};

	const getCurrentLocation = () => {
		if (!navigator.geolocation) {
			alert("Geolocation not supported");
			return;
		}

		navigator.geolocation.getCurrentPosition(
			(position) => {
				setFormData((prev) => ({
					...prev,
					coordinates: {
						lat: position.coords.latitude,
						lng: position.coords.longitude,
					},
				}));
				setLocationMode("picked");
				alert(
					"Location captured! You can adjust the coordinates if needed.",
				);
			},
			(error) => {
				alert("Unable to get location. Please enter manually.");
			},
		);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			const submitData = {
				...formData,
				images,
				coordinates: {
					lat: parseFloat(formData.coordinates.lat) || null,
					lng: parseFloat(formData.coordinates.lng) || null,
				},
			};

			await axios.post(`${API_URL}/businesses`, submitData);
			alert("Business added successfully!");

			if (onSuccess) {
				onSuccess();
			}
		} catch (error) {
			console.error("Submission failed:", error);
			alert("Failed to add business");
		}
	};

	const days = [
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
		"sunday",
	];

	return (
		<div className="relative max-h-[90vh] overflow-y-auto p-6">
			{/* Close button */}
			{onClose && (
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
				>
					✕
				</button>
			)}

			<h2 className="text-2xl font-bold mb-4">List Your Business</h2>

			<form onSubmit={handleSubmit} className="space-y-6">
				{/* Basic Info */}
				<div className="space-y-4">
					<h3 className="font-semibold text-lg border-b pb-2">
						Basic Information
					</h3>

					<div>
						<label className="block text-sm font-medium mb-1">
							Business Name *
						</label>
						<input
							type="text"
							name="name"
							required
							value={formData.name}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							Category *
						</label>
						<select
							name="category"
							value={formData.category}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
						>
							<option value="Food & Dining">Food & Dining</option>
							<option value="Retail & Shopping">
								Retail & Shopping
							</option>
							<option value="Services">Services</option>
							<option value="Health & Beauty">
								Health & Beauty
							</option>
							<option value="Hardware & Construction">
								Hardware & Construction
							</option>
							<option value="Transport">Transport</option>
							<option value="Education">Education</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							Description *
						</label>
						<textarea
							name="description"
							required
							value={formData.description}
							onChange={handleChange}
							rows="3"
							className="w-full border rounded-lg p-2"
						/>
					</div>
				</div>

				{/* Contact Info */}
				<div className="space-y-4">
					<h3 className="font-semibold text-lg border-b pb-2">
						Contact Information
					</h3>

					<div>
						<label className="block text-sm font-medium mb-1">
							Phone Number *
						</label>
						<input
							type="tel"
							name="phone"
							required
							value={formData.phone}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
							placeholder="07XX XXX XXX"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							WhatsApp Number
						</label>
						<input
							type="tel"
							name="whatsapp"
							value={formData.whatsapp}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
							placeholder="Same as phone if empty"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							Email
						</label>
						<input
							type="email"
							name="email"
							value={formData.email}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
						/>
					</div>
				</div>

				{/* Location */}
				<div className="space-y-4">
					<h3 className="font-semibold text-lg border-b pb-2">
						Location
					</h3>

					<div>
						<label className="block text-sm font-medium mb-1">
							Area *
						</label>
						<select
							name="location_tag"
							value={formData.location_tag}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
						>
							<option value="Phase 1">Phase 1</option>
							<option value="Phase 2">Phase 2</option>
							<option value="Near Tassia Mall">
								Near Tassia Mall
							</option>
							<option value="Fedha Estate">Fedha Estate</option>
							<option value="Nyayo Estate">Nyayo Estate</option>
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							Exact Location (Landmarks)
						</label>
						<input
							type="text"
							name="exact_location"
							value={formData.exact_location}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
							placeholder="e.g., Opposite Tassia Primary School"
						/>
					</div>

					<div className="border rounded-lg p-4">
						<div className="flex justify-between items-center mb-3">
							<label className="font-medium">
								Map Coordinates
							</label>
							<button
								type="button"
								onClick={getCurrentLocation}
								className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
							>
								📍 Use My Location
							</button>
						</div>
						<div className="grid grid-cols-2 gap-2">
							<input
								type="number"
								name="coordinates.lat"
								value={formData.coordinates.lat}
								onChange={handleChange}
								placeholder="Latitude"
								className="border rounded p-2 text-sm"
								step="any"
							/>
							<input
								type="number"
								name="coordinates.lng"
								value={formData.coordinates.lng}
								onChange={handleChange}
								placeholder="Longitude"
								className="border rounded p-2 text-sm"
								step="any"
							/>
						</div>
						<p className="text-xs text-gray-500 mt-2">
							Optional: Helps show business on map
						</p>
					</div>
				</div>

				{/* Business Hours */}
				<div className="space-y-4">
					<h3 className="font-semibold text-lg border-b pb-2">
						Business Hours
					</h3>

					{days.map((day) => (
						<div key={day} className="border rounded-lg p-3">
							<div className="flex items-center justify-between mb-2">
								<label className="font-medium capitalize">
									{day}
								</label>
								<label className="flex items-center gap-2">
									<input
										type="checkbox"
										checked={formData.hours[day].closed}
										onChange={(e) =>
											handleHourChange(
												day,
												"closed",
												e.target.checked,
											)
										}
									/>
									<span className="text-sm">Closed</span>
								</label>
							</div>

							{!formData.hours[day].closed && (
								<div className="grid grid-cols-2 gap-2">
									<input
										type="time"
										value={formData.hours[day].open}
										onChange={(e) =>
											handleHourChange(
												day,
												"open",
												e.target.value,
											)
										}
										className="border rounded p-2"
									/>
									<input
										type="time"
										value={formData.hours[day].close}
										onChange={(e) =>
											handleHourChange(
												day,
												"close",
												e.target.value,
											)
										}
										className="border rounded p-2"
									/>
								</div>
							)}
						</div>
					))}
				</div>

				{/* Photos */}
				<div className="space-y-4">
					<h3 className="font-semibold text-lg border-b pb-2">
						Business Photos
					</h3>

					<div>
						<input
							type="file"
							multiple
							accept="image/*"
							onChange={handleImageUpload}
							className="w-full"
						/>
						{uploading && (
							<p className="text-sm text-gray-500 mt-1">
								Uploading...
							</p>
						)}
					</div>

					{images.length > 0 && (
						<div className="grid grid-cols-3 gap-2 mt-2">
							{images.map((url, idx) => (
								<img
									key={idx}
									src={url}
									alt={`Business ${idx + 1}`}
									className="w-full h-24 object-cover rounded"
								/>
							))}
						</div>
					)}
				</div>

				<div className="flex gap-3">
					{onClose && (
						<button
							type="button"
							onClick={onClose}
							className="flex-1 bg-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-400"
						>
							Cancel
						</button>
					)}
					<button
						type="submit"
						className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
					>
						Submit Business
					</button>
				</div>
			</form>
		</div>
	);
};

export default BusinessForm;

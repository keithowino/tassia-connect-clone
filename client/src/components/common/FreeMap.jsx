import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in React-Leaflet (required for images to load)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
	iconUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Custom premium marker (gold star icon)
const premiumIcon = new L.Icon({
	iconUrl:
		"https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

// Regular marker (red)
const defaultIcon = new L.Icon({
	iconUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

// Component to auto-fit map bounds to show all markers
const FitBounds = ({ businesses }) => {
	const map = useMap();

	useEffect(() => {
		const validBusinesses = businesses.filter(
			(b) => b.coordinates?.lat && b.coordinates?.lng,
		);
		if (validBusinesses.length > 0) {
			const bounds = L.latLngBounds(
				validBusinesses.map((b) => [
					b.coordinates.lat,
					b.coordinates.lng,
				]),
			);
			map.fitBounds(bounds, { padding: [50, 50] });
		} else {
			// Default to Tassia area if no businesses with coordinates
			map.setView([-1.2921, 36.8219], 13);
		}
	}, [businesses, map]);

	return null;
};

const FreeMap = ({ businesses, onSelectBusiness, height = "400px" }) => {
	const [selectedBusiness, setSelectedBusiness] = useState(null);

	// Filter businesses that have coordinates
	const businessesWithLocation = businesses.filter(
		(b) => b.coordinates?.lat && b.coordinates?.lng,
	);

	if (businessesWithLocation.length === 0) {
		return (
			<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
				<div className="text-6xl mb-4">🗺️</div>
				<h3 className="text-lg font-semibold text-yellow-800 mb-2">
					No locations on map yet
				</h3>
				<p className="text-yellow-700 mb-4">
					Businesses haven't added their map locations yet.
				</p>
				<button
					onClick={() => {
						// Scroll to add business form
						const addButton = document.querySelector(
							'button[class*="bg-yellow-500"]',
						);
						if (addButton) addButton.click();
					}}
					className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400 transition"
				>
					+ Add Your Business Location
				</button>
			</div>
		);
	}

	// Calculate center point for Tassia area
	const center = [-1.2921, 36.8219]; // Nairobi coordinates

	return (
		<div className="rounded-lg overflow-hidden shadow-lg">
			<div className="bg-white p-2 border-b flex justify-between items-center">
				<div className="flex items-center gap-4 text-sm">
					<div className="flex items-center gap-1">
						<div className="w-4 h-4 bg-red-500 rounded-full"></div>
						<span>Regular Business</span>
					</div>
					<div className="flex items-center gap-1">
						<div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
						<span>Premium Business</span>
					</div>
				</div>
				<p className="text-xs text-gray-500">
					{businessesWithLocation.length} businesses on map
				</p>
			</div>

			<MapContainer
				center={center}
				zoom={13}
				style={{ height, width: "100%" }}
				className="z-0"
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>

				{businessesWithLocation.map((business) => (
					<Marker
						key={business._id}
						position={[
							business.coordinates.lat,
							business.coordinates.lng,
						]}
						icon={business.is_premium ? premiumIcon : defaultIcon}
						eventHandlers={{
							click: () => {
								setSelectedBusiness(business);
								if (onSelectBusiness)
									onSelectBusiness(business);
							},
						}}
					>
						<Popup>
							<div className="min-w-[200px] max-w-xs">
								<div className="flex items-start justify-between gap-2">
									<h3 className="font-bold text-lg">
										{business.name}
									</h3>
									{business.is_premium && (
										<span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full font-bold">
											⭐ Premium
										</span>
									)}
								</div>
								<p className="text-sm text-gray-600 mt-1">
									{business.category}
								</p>
								<p className="text-xs text-gray-500 mt-1">
									{business.location_tag}
								</p>
								<p className="text-sm mt-2">
									{business.description?.substring(0, 100)}
								</p>
								<div className="mt-3 space-y-2">
									<a
										href={`tel:${business.phone}`}
										className="block bg-green-600 text-white text-center py-1 rounded text-sm hover:bg-green-700"
									>
										📞 Call {business.phone}
									</a>
									<button
										onClick={() => {
											if (onSelectBusiness) {
												onSelectBusiness(business);
											}
											// Close popup by clicking the map
											const closeButton =
												document.querySelector(
													".leaflet-popup-close-button",
												);
											if (closeButton)
												closeButton.click();
										}}
										className="w-full bg-blue-500 text-white py-1 rounded text-sm hover:bg-blue-600"
									>
										View Full Details
									</button>
								</div>
							</div>
						</Popup>
					</Marker>
				))}

				<FitBounds businesses={businesses} />
			</MapContainer>
		</div>
	);
};

export default FreeMap;

// Helper function to get current day name safely
const getCurrentDayName = () => {
	const days = [
		"sunday",
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
	];
	const today = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
	return days[today];
};

// Format the new hours object into a readable string
export const formatHours = (hours, legacyOpeningHours = null) => {
	// If we have the new hours object, use it
	if (hours && typeof hours === "object" && Object.keys(hours).length > 0) {
		const today = getCurrentDayName();
		const todayHours = hours[today];

		if (todayHours && !todayHours.closed) {
			return `Open today: ${todayHours.open} - ${todayHours.close}`;
		} else if (todayHours && todayHours.closed) {
			return "Closed today";
		}

		// Show regular hours as fallback
		if (hours.monday && !hours.monday.closed) {
			const openTime = hours.monday.open;
			const closeTime = hours.monday.close;
			return `Mon-Fri: ${openTime} - ${closeTime}`;
		}

		if (hours.monday && hours.monday.closed) {
			return "Check hours for details";
		}
	}

	// Fallback to legacy opening_hours
	if (legacyOpeningHours) {
		return legacyOpeningHours;
	}

	return "Hours not specified";
};

// Get full hours display for detailed view
export const getFullHoursDisplay = (hours) => {
	if (!hours) return null;

	const days = [
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
		"sunday",
	];
	const dayNames = [
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday",
		"Sunday",
	];

	const display = [];
	for (let i = 0; i < days.length; i++) {
		const dayData = hours[days[i]];
		if (!dayData) continue;

		if (dayData.closed) {
			display.push({ day: dayNames[i], hours: "Closed", isClosed: true });
		} else if (dayData.open && dayData.close) {
			display.push({
				day: dayNames[i],
				hours: `${dayData.open} - ${dayData.close}`,
				isClosed: false,
			});
		}
	}

	return display.length > 0 ? display : null;
};

// Check if business is open now (improved version)
export const isOpenNow = (hours) => {
	if (!hours) return false;

	const now = new Date();
	const currentDayIndex = now.getDay(); // 0 = Sunday
	const daysMap = [
		"sunday",
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
	];
	const currentDay = daysMap[currentDayIndex];

	const currentTime =
		now.getHours().toString().padStart(2, "0") +
		":" +
		now.getMinutes().toString().padStart(2, "0");

	const todayHours = hours[currentDay];

	if (!todayHours || todayHours.closed) return false;
	if (!todayHours.open || !todayHours.close) return false;

	return currentTime >= todayHours.open && currentTime <= todayHours.close;
};

// Get formatted hours for a specific day
export const getDayHours = (hours, day) => {
	if (!hours || !hours[day]) return null;

	const dayData = hours[day];
	if (dayData.closed) return "Closed";
	if (dayData.open && dayData.close)
		return `${dayData.open} - ${dayData.close}`;
	return null;
};

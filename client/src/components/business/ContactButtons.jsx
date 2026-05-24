const ContactButtons = ({ phone, whatsapp, businessName }) => {
	const formattedPhone = phone?.replace(/\D/g, "");
	const whatsappNumber = whatsapp || phone;
	const formattedWhatsapp = whatsappNumber?.replace(/\D/g, "");

	return (
		<div className="flex gap-2 mt-3">
			<a
				href={`tel:${formattedPhone}`}
				className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm hover:bg-green-700 transition text-center flex items-center justify-center gap-2"
			>
				📞 Call Now
			</a>
			<a
				href={`https://wa.me/${formattedWhatsapp}?text=Hello%2C%20I%27m%20interested%20in%20${encodeURIComponent(businessName)}`}
				target="_blank"
				rel="noopener noreferrer"
				className="flex-1 bg-green-500 text-white py-2 rounded-lg text-sm hover:bg-green-600 transition text-center flex items-center justify-center gap-2"
			>
				💬 WhatsApp
			</a>
		</div>
	);
};

export default ContactButtons;

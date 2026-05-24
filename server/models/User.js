const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
	email: { type: String, required: true, unique: true, lowercase: true },
	password: { type: String, required: true },
	name: { type: String, required: true },
	phone: { type: String },
	role: {
		type: String,
		enum: ["admin", "business_owner", "user"],
		default: "user",
	},
	business_id: { type: mongoose.Schema.Types.ObjectId, ref: "Business" },
	is_active: { type: Boolean, default: true },
	created_at: { type: Date, default: Date.now },
});

// Hash password before saving - FIXED for Mongoose 6+
// DON'T use next() with async/await - just use async function
userSchema.pre("save", async function () {
	// Only hash the password if it has been modified (or is new)
	if (!this.isModified("password")) {
		return;
	}

	try {
		// Generate salt and hash password
		const salt = await bcrypt.genSalt(10);
		this.password = await bcrypt.hash(this.password, salt);
	} catch (error) {
		throw error;
	}
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
	try {
		return await bcrypt.compare(candidatePassword, this.password);
	} catch (error) {
		throw error;
	}
};

// Optional: Add method to get public profile (excludes sensitive data)
userSchema.methods.getPublicProfile = function () {
	return {
		id: this._id,
		email: this.email,
		name: this.name,
		phone: this.phone,
		role: this.role,
		created_at: this.created_at,
	};
};

module.exports = mongoose.model("User", userSchema);

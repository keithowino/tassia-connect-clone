import React, { useState } from "react";
import axios from "axios";

// const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const API_URL = "http://localhost:5000/api";

const LoginModal = ({ onClose, onLoginSuccess }) => {
	const [isLogin, setIsLogin] = useState(true); // true = login, false = register
	const [formData, setFormData] = useState({
		email: "",
		password: "",
		name: "",
		phone: "",
		role: "business_owner",
	});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		});
		setError("");
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setError("");

		try {
			const endpoint = isLogin ? "/auth/login" : "/auth/register";
			const response = await axios.post(
				`${API_URL}${endpoint}`,
				formData,
			);

			// Store token in localStorage
			localStorage.setItem("token", response.data.token);
			localStorage.setItem("user", JSON.stringify(response.data.user));

			// Call success callback
			if (onLoginSuccess) {
				onLoginSuccess(response.data.user);
			}

			onClose();
		} catch (error) {
			setError(error.response?.data?.error || "Authentication failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
			<div className="bg-white rounded-xl max-w-md w-full p-6">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold">
						{isLogin ? "Login" : "Register as Business Owner"}
					</h2>
					<button
						onClick={onClose}
						className="text-gray-500 hover:text-gray-700 text-2xl"
					>
						✕
					</button>
				</div>

				{error && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit} className="space-y-4">
					<div>
						<label className="block text-sm font-medium mb-1">
							Email *
						</label>
						<input
							type="email"
							name="email"
							required
							value={formData.email}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
							placeholder="you@example.com"
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">
							Password *
						</label>
						<input
							type="password"
							name="password"
							required
							value={formData.password}
							onChange={handleChange}
							className="w-full border rounded-lg p-2"
							placeholder="••••••••"
						/>
					</div>

					{!isLogin && (
						<>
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
									placeholder="Your Business Name"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">
									Phone Number
								</label>
								<input
									type="tel"
									name="phone"
									value={formData.phone}
									onChange={handleChange}
									className="w-full border rounded-lg p-2"
									placeholder="07XX XXX XXX"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium mb-1">
									Account Type
								</label>
								<select
									name="role"
									value={formData.role}
									onChange={handleChange}
									className="w-full border rounded-lg p-2"
								>
									<option value="business_owner">
										Business Owner
									</option>
									<option value="user">Regular User</option>
								</select>
							</div>
						</>
					)}

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400"
					>
						{loading
							? "Processing..."
							: isLogin
								? "Login"
								: "Register"}
					</button>
				</form>

				<div className="mt-4 text-center">
					<button
						onClick={() => {
							setIsLogin(!isLogin);
							setError("");
						}}
						className="text-green-600 hover:underline text-sm"
					>
						{isLogin
							? "Don't have an account? Register"
							: "Already have an account? Login"}
					</button>
				</div>
			</div>
		</div>
	);
};

export default LoginModal;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
	signup,
	resetSignupForm,
	setSignupForm,
} from "../stores/authReducer";

export const SignupForm = () => {
	const signupForm = useSelector((state) => state.auth.signupForm);
	const loadingCheckAuth = useSelector((state) => state.auth.loadingCheckAuth);
	const loadingSignup = useSelector((state) => state.auth.loadingSignup);
	const errorSignup = useSelector((state) => state.auth.errorSignup);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const [confirmPassword, setConfirmPassword] = useState("");

	const updateSignupForm = (e) => {
		const { name, value } = e.target;
		dispatch(
			setSignupForm({
				...signupForm,
				[name]: value,
			})
		);
	};

	const handleSignup = async (e) => {
		e.preventDefault();
		if (signupForm.password !== confirmPassword) {
			alert("Passwords do not match!");
			return;
		}
		try {
			await dispatch(signup(signupForm)).unwrap();
			dispatch(resetSignupForm());
			navigate("/");
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="space-y-5">
			{errorSignup ? <div className="alert-error">{errorSignup}</div> : null}
			<form onSubmit={handleSignup} className="space-y-5">
			<div className="space-y-2">
				<label
					className="text-sm font-medium text-text"
					htmlFor="email"
				>
					Email
				</label>
				<input
					className="input-field"
					onChange={updateSignupForm}
					value={signupForm.email}
					type="email"
					name="email"
					placeholder="Email"
					required
					disabled={loadingCheckAuth || loadingSignup}
				/>
			</div>

			<div className="space-y-2">
				<label
					className="text-sm font-medium text-text"
					htmlFor="password"
				>
					Password
				</label>
				<input
					className="input-field"
					onChange={updateSignupForm}
					value={signupForm.password}
					type="password"
					name="password"
					placeholder="Password"
					required
					disabled={loadingCheckAuth || loadingSignup}
				/>
			</div>

			<div className="space-y-2">
				<label
					className="text-sm font-medium text-text"
					htmlFor="confirmPassword"
				>
					Confirm Password
				</label>
				<input
					className="input-field"
					onChange={(e) => setConfirmPassword(e.target.value)}
					value={confirmPassword}
					type="password"
					name="confirmPassword"
					placeholder="Confirm Password"
					required
					disabled={loadingCheckAuth || loadingSignup}
				/>
			</div>

			<div className="flex justify-end">
				<button
					type="submit"
					className="button-primary w-full"
					disabled={loadingCheckAuth || loadingSignup}
				>
					{loadingSignup ? (
						<>
							<span className="loading-ring" />
							Creating account...
						</>
					) : (
						"Sign up"
					)}
				</button>
			</div>
			</form>
		</div>
	);
};

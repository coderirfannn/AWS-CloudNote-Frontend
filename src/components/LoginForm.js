import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login, resetLoginForm, setLoginForm } from "../stores/authReducer";

const LoginForm = () => {
	const loginForm = useSelector((state) => state.auth.loginForm);
	const loadingLogin = useSelector((state) => state.auth.loadingLogin);
	const errorLogin = useSelector((state) => state.auth.errorLogin);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const updateLoginForm = (e) => {
		const { name, value } = e.target;
		dispatch(
			setLoginForm({
				...loginForm,
				[name]: value,
			})
		);
	};

	const handleLogin = async (e) => {
		e.preventDefault();
		try {
			await dispatch(login(loginForm)).unwrap();
			dispatch(resetLoginForm());
			navigate("/");
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="space-y-5">
			<p className="helper-text">
				Use the email and password tied to your workspace account.
			</p>
			{errorLogin ? <div className="alert-error">{errorLogin}</div> : null}
			<form onSubmit={handleLogin} className="space-y-5">
			<div className="space-y-2">
				<label
					className="text-sm font-medium text-text"
					htmlFor="email"
				>
					Email
				</label>
				<input
					className="input-field"
					id="email"
					onChange={updateLoginForm}
					value={loginForm.email}
					type="email"
					name="email"
					autoComplete="email"
					placeholder="Email"
					required
					disabled={loadingLogin}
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
					id="password"
					onChange={updateLoginForm}
					value={loginForm.password}
					type="password"
					name="password"
					autoComplete="current-password"
					placeholder="Password"
					required
					disabled={loadingLogin}
				/>
			</div>

			<div className="flex justify-end">
				<button
					className="button-primary w-full"
					type="submit"
					disabled={loadingLogin}
				>
					{loadingLogin ? (
						<>
							<span className="loading-ring" />
							Signing in...
						</>
					) : (
						"Login"
					)}
				</button>
			</div>
			</form>
		</div>
	);
};

export default LoginForm;

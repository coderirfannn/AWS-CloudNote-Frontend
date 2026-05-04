import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../stores/authReducer";
import { clearNotes } from "../stores/notesReducer";

export const LogoutPage = () => {
	const dispatch = useDispatch();
	const loadingLogout = useSelector((state) => state.auth.loadingLogout);

	useEffect(() => {
		dispatch(logoutUser());
		dispatch(clearNotes());
	}, [dispatch]);

	if (loadingLogout) {
		return (
			<div className="auth-page">
				<div className="surface max-w-md px-8 py-10 text-center">
					<span className="loading-ring" />
					<p className="mt-4 text-lg font-medium text-white">Signing you out...</p>
					<p className="mt-2 text-sm text-muted">Cleaning up your session and clearing local note state.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="auth-page">
			<div className="surface max-w-md px-8 py-10 text-center">
				<span className="kicker">Session ended</span>
				<h1 className="mt-4 text-3xl font-semibold text-white">You are now logged out</h1>
				<p className="mt-3 text-sm text-muted">Thank you for using CloudNotes.</p>
			</div>
		</div>
	);
};

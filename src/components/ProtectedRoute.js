import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
	const user = useSelector((state) => state.auth.user);
	const loadingCheckAuth = useSelector((state) => state.auth.loadingCheckAuth);

	if (loadingCheckAuth) {
		return (
			<div className="surface mx-auto mt-10 flex max-w-md items-center justify-center px-6 py-10 text-center">
				<span className="loading-ring" />
				<p className="ml-3 text-sm text-muted">Checking session...</p>
			</div>
		);
	}

	if (!user) {
		return <Navigate to="/login" replace />;
	}

	return children;
};

export default ProtectedRoute;

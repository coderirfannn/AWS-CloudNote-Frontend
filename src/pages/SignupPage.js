import React from "react";
import { SignupForm } from "../components/SignupForm";

export const SignupPage = () => {
	return (
		<div className="auth-page">
			<div className="auth-panel">
				<div className="auth-panel-header">
					<span className="kicker">Create account</span>
					<h1 className="mt-4 text-3xl font-semibold text-white">Start your workspace</h1>
					<p className="mt-2 text-sm text-muted">Create an account to manage notes, uploads, and secure access.</p>
				</div>
				<div className="auth-panel-body">
					<SignupForm />
				</div>
			</div>
		</div>
	);
};

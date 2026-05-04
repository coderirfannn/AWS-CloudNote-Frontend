import React from "react";
import LoginForm from "../components/LoginForm";

const LoginPage = () => {
	return (
		<div className="auth-page auth-page-login">
			<div className="auth-panel auth-panel-login">
				<aside className="auth-panel-aside">
					<div className="auth-aside-content">
						<span className="kicker">Access vault</span>
						<div className="space-y-3">
							<h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
								Welcome back
							</h1>
							<p className="max-w-md text-sm leading-6 text-muted sm:text-base">
								Sign in to manage notes, uploads, and secure downloads from one place.
							</p>
						</div>

						<div className="grid gap-3 sm:grid-cols-3">
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
								<p className="text-lg font-semibold text-white">Fast</p>
								<p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">Instant access</p>
							</div>
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
								<p className="text-lg font-semibold text-white">Secure</p>
								<p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">Cookie sessions</p>
							</div>
							<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
								<p className="text-lg font-semibold text-white">Simple</p>
								<p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted">One workspace</p>
							</div>
						</div>
					</div>

					<div className="auth-metrics">
						<div className="auth-metric">
							<span className="auth-metric-value">1</span>
							<p className="auth-metric-label">vault for notes</p>
						</div>
						<div className="auth-metric">
							<span className="auth-metric-value">24/7</span>
							<p className="auth-metric-label">secure access</p>
						</div>
						<div className="auth-metric">
							<span className="auth-metric-value">0</span>
							<p className="auth-metric-label">extra clutter</p>
						</div>
					</div>
				</aside>

				<section className="auth-panel-main">
					<div className="mb-6 border-b border-white/10 pb-6">
						<p className="kicker">Sign in</p>
						<h2 className="mt-4 text-2xl font-semibold text-white">Continue to your workspace</h2>
						<p className="mt-2 text-sm leading-6 text-muted">
							Use your account to access notes, uploads, and private files.
						</p>
					</div>
					<LoginForm />
				</section>
			</div>
		</div>
	);
};

export default LoginPage;

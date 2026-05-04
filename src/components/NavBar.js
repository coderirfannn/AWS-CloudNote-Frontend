import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import logo from "../assets/notes.png";

export const NavBar = () => {
	const user = useSelector((state) => state.auth.user);
	const loadingCheckAuth = useSelector((state) => state.auth.loadingCheckAuth);
	const loadingLogout = useSelector((state) => state.auth.loadingLogout);

	return (
			<nav className="brand-shell">
				<div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
					<Link to="/" className="flex items-center gap-3">
						<img src={logo} alt="CloudNotes" className="h-10 w-10 rounded-2xl border border-white/10 bg-white/5 p-1" />
						<div>
							<p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">CloudNotes</p>
							<p className="text-xs text-muted">Secure note vault</p>
						</div>
					</Link>

					<div className="flex items-center gap-3">
						{loadingCheckAuth || loadingLogout ? <span className="loading-ring" aria-label="Loading" /> : null}
						{user ? (
							<>
								<span className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-text sm:inline-flex">{user}</span>
								<Link to="/logout" className="nav-link nav-link-active">
									Logout
								</Link>
							</>
						) : (
							<>
								<Link to="/login" className="nav-link">
									Login
								</Link>
								<Link to="/signup" className="nav-link nav-link-active">
									Sign up
								</Link>
							</>
						)}
					</div>
				</div>
			</nav>
	);
};

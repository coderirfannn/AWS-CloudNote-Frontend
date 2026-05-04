import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import LoginPage from "../pages/LoginPage";
import { LogoutPage } from "../pages/LogoutPage";
import NotesPage from "../pages/NotesPage";
import { SignupPage } from "../pages/SignupPage";
import AuthRoute from "./AuthRoute";
import { NavBar } from "./NavBar";
import ProtectedRoute from "./ProtectedRoute";
import { checkAuth } from "../stores/authReducer";

function App() {
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(checkAuth());
	}, [dispatch]);

	return (
		<div className="app-shell">
			<BrowserRouter>
				<NavBar />
				<main className="page-shell">
					<Routes>
					<Route
						path="/"
						element={
							<ProtectedRoute>
								<NotesPage />
							</ProtectedRoute>
						}
					/>
					<Route
						path="/login"
						element={
							<AuthRoute>
								<LoginPage />
							</AuthRoute>
						}
					/>
					<Route
						path="/signup"
						element={
							<AuthRoute>
								<SignupPage />
							</AuthRoute>
						}
					/>
					<Route
						path="/logout"
						element={
							<ProtectedRoute>
								<LogoutPage />
							</ProtectedRoute>
						}
					/>
					</Routes>
				</main>
			</BrowserRouter>
		</div>
	);
}

export default App;

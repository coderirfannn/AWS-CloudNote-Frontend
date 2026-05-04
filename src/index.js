import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./components/App";
import "./index.css";
import { store } from "./stores/store";
import { clearStoredAuthToken, configureApiInterceptors } from "./api/client";
import { setUser } from "./stores/authReducer";
import { clearNotes } from "./stores/notesReducer";

configureApiInterceptors({
	onAuthError: () => {
		clearStoredAuthToken();
		store.dispatch(setUser(null));
		store.dispatch(clearNotes());
	},
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
	<Provider store={store}>
		<App />
	</Provider>
);

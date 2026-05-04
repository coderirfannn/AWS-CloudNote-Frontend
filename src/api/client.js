import axios from "axios";

const AUTH_TOKEN_KEY = "cloudnotes_auth_token";

export const api = axios.create({
	baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:3001",
	withCredentials: true,
});

export const getStoredAuthToken = () => localStorage.getItem(AUTH_TOKEN_KEY);

export const setStoredAuthToken = (token) => {
	if (token) {
		localStorage.setItem(AUTH_TOKEN_KEY, token);
		return;
	}

	localStorage.removeItem(AUTH_TOKEN_KEY);
};

export const clearStoredAuthToken = () => {
	localStorage.removeItem(AUTH_TOKEN_KEY);
};

const readCookie = (name) => {
	const cookie = document.cookie
		.split("; ")
		.find((entry) => entry.startsWith(`${name}=`));
	return cookie ? decodeURIComponent(cookie.split("=").slice(1).join("=")) : null;
};

export const configureApiInterceptors = ({ onAuthError } = {}) => {
	api.interceptors.request.use((config) => {
		const authToken = getStoredAuthToken();
		if (authToken) {
			config.headers = config.headers || {};
			config.headers.Authorization = `Bearer ${authToken}`;
		}

		const method = (config.method || "get").toLowerCase();
		if (["post", "put", "patch", "delete"].includes(method)) {
			const csrfToken = readCookie("XSRF-TOKEN");
			if (csrfToken) {
				config.headers = config.headers || {};
				config.headers["X-CSRF-Token"] = csrfToken;
			}
		}
		return config;
	});

	api.interceptors.response.use(
		(response) => response,
		(error) => {
			const statusCode = error?.response?.status;
			if ((statusCode === 401 || statusCode === 403) && onAuthError) {
				onAuthError(error);
			}
			return Promise.reject(error);
		}
	);
};
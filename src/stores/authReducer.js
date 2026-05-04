import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api, clearStoredAuthToken, setStoredAuthToken } from "../api/client";

const initialState = {
	loginForm: {
		email: "",
		password: "",
	},
	signupForm: {
		email: "",
		password: "",
	},
	user: null,
	loadingCheckAuth: true,
	errorCheckAuth: null,
	loadingLogin: false,
	errorLogin: null,
	loadingSignup: false,
	errorSignup: null,
	loadingLogout: false,
	errorLogout: null,
};

export const checkAuth = createAsyncThunk("auth/checkAuth", async () => {
	const res = await api.get("/api/auth/check-auth");
	return res.data.email;
});

export const login = createAsyncThunk("auth/login", async (loginForm) => {
	const res = await api.post("/api/auth/login", loginForm);
	setStoredAuthToken(res.data.token);

	return res.data.email;
});

export const signup = createAsyncThunk("auth/signup", async (signupForm) => {
	const res = await api.post("/api/auth/signup", signupForm);
	setStoredAuthToken(res.data.token);
	return res.data.email;
});

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
	await api.post("/api/auth/logout");
	clearStoredAuthToken();
});

export const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		setLoginForm: (state, action) => {
			state.loginForm = action.payload;
		},
		resetLoginForm: (state) => {
			state.loginForm = initialState.loginForm;
		},
		// setLoggedIn: (state, action) => {
		// 	state.loggedIn = action.payload;
		// },
		setSignupForm: (state, action) => {
			state.signupForm = action.payload;
		},
		resetSignupForm: (state, action) => {
			state.signupForm = initialState.signupForm;
		},
		setUser: (state, action) => {
			state.user = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(checkAuth.pending, (state) => {
				state.loadingCheckAuth = true;
				state.errorCheckAuth = null;
			})
			.addCase(checkAuth.fulfilled, (state, action) => {
				state.loadingCheckAuth = false;
				// state.loggedIn = true;
				state.user = action.payload;
			})
			.addCase(checkAuth.rejected, (state, action) => {
				state.loadingCheckAuth = false;
				// state.loggedIn = false;
				state.user = null;
				state.errorCheckAuth = action.error.message;
			})
			.addCase(login.pending, (state) => {
				state.loadingLogin = true;
				state.errorLogin = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.loadingLogin = false;
				state.user = action.payload;
			})
			.addCase(login.rejected, (state, action) => {
				state.loadingLogin = false;
				// state.loggedIn = false;
				state.user = null;
				state.errorLogin = action.error.message;
			})
		.addCase(signup.pending, (state) => {
			state.loadingSignup = true;
			state.errorSignup = null;
		})
		.addCase(signup.fulfilled, (state, action) => {
			state.loadingSignup = false;
			state.user = action.payload;
		})
		.addCase(signup.rejected, (state, action) => {
			state.loadingSignup = false;
			state.user = null;
			state.errorSignup = action.error.message;
		})
			.addCase(logoutUser.pending, (state) => {
				state.loadingLogout = true;
				state.errorLogout = null;
			})
			.addCase(logoutUser.fulfilled, (state, action) => {
				state.loadingLogout = false;
				state.user = null;
			})
			.addCase(logoutUser.rejected, (state, action) => {
				state.loadingLogout = false;
				state.errorLogout = action.error.message;
			});
	},
});

export const {
	setLoginForm,
	resetLoginForm,
	setLoggedIn,
	setSignupForm,
	resetSignupForm,
	setUser,
} = authSlice.actions;

export default authSlice.reducer;

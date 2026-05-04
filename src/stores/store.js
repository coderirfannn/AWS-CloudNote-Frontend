import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./authReducer";
import filesReducer from "./filesReducer";
import notesReducer from "./notesReducer";

export const store = configureStore({
	reducer: {
		notes: notesReducer,
		auth: authReducer,
		files: filesReducer,
	},
	devTools: true,
});

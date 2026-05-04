import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/client";

const initialState = {
	loading: false,
	error: null,
	notes: [],
	createForm: {
		title: "",
		description: "",
	},
	updateForm: {
		_id: null,
		title: "",
		description: "",
	},
};

// Generates pending, fulfilled and rejected action types
export const fetchNotes = createAsyncThunk("notes/fetchNotes", async () => {
	const res = await api.get("/api/notes");
	return res.data.notes;
});

export const createNote = createAsyncThunk("notes/createNote", async (createForm) => {
	const res = await api.post("/api/notes", createForm);
	return res.data.note;
});

export const updateNoteAsync = createAsyncThunk("notes/updateNote", async (updateForm) => {
	const res = await api.put(`/api/notes/${updateForm._id}`, {
		title: updateForm.title,
		description: updateForm.description,
	});
	return res.data.note;
});

export const deleteNoteAsync = createAsyncThunk("notes/deleteNote", async (noteId) => {
	await api.delete(`/api/notes/${noteId}`);
	return noteId;
});

export const notesSlice = createSlice({
	name: "notes",
	initialState,
	reducers: {
		clearNotes: (state) => {
			state.notes = [];
		},
		setCreateForm: (state, action) => {
			state.createForm = action.payload;
		},
		resetCreateForm: (state) => {
			state.createForm = initialState.createForm;
		},
		setUpdateForm: (state, action) => {
			state.updateForm = action.payload;
		},
		resetUpdateForm: (state, action) => {
			state.updateForm = initialState.updateForm;
		},
		addNote: (state, action) => {
			state.notes.push(action.payload);
		},
		deleteNote: (state, action) => {
			state.notes = state.notes.filter((note) => note._id !== action.payload);
		},
		updateNote: (state, action) => {
			state.notes = state.notes.map((note) =>
				note._id === action.payload._id ? action.payload : note
			);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchNotes.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchNotes.fulfilled, (state, action) => {
				state.loading = false;
				state.notes = action.payload;
			})
			.addCase(fetchNotes.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message;
			});
		builder
			.addCase(createNote.fulfilled, (state, action) => {
				state.notes.unshift(action.payload);
			})
			.addCase(updateNoteAsync.fulfilled, (state, action) => {
				state.notes = state.notes.map((note) =>
					note._id === action.payload._id ? action.payload : note
				);
			})
			.addCase(deleteNoteAsync.fulfilled, (state, action) => {
				state.notes = state.notes.filter((note) => note._id !== action.payload);
			});
	},
});

export const {
	clearNotes,
	setCreateForm,
	resetCreateForm,
	setUpdateForm,
	resetUpdateForm,
	addNote,
	deleteNote,
	updateNote,
} = notesSlice.actions;

export default notesSlice.reducer;

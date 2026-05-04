import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/client";

const initialState = {
	loading: false,
	uploading: false,
	error: null,
	files: [],
};

export const fetchFiles = createAsyncThunk("files/fetchFiles", async () => {
	const res = await api.get("/api/files");
	return res.data.files;
});

export const uploadFile = createAsyncThunk(
	"files/uploadFile",
	async ({ file }) => {
		const cloudName = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
		const uploadPreset = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

		if (!cloudName || !uploadPreset) {
			throw new Error("Cloudinary configuration is missing.");
		}

		const draftResponse = await api.post("/api/files/upload-draft", {
			fileName: file.name,
			fileType: file.type || "application/octet-stream",
			size: file.size,
		});

		const formData = new FormData();
		formData.append("file", file);
		formData.append("upload_preset", uploadPreset);
		formData.append("folder", "notes-mern-app");

		const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
			method: "POST",
			body: formData,
		});

		const uploadResult = await uploadResponse.json();

		if (!uploadResponse.ok) {
			throw new Error(uploadResult?.error?.message || "Upload to Cloudinary failed");
		}

		const completeResponse = await api.post(`/api/files/${draftResponse.data.file._id}/complete`, {
			publicId: uploadResult.public_id,
			secureUrl: uploadResult.secure_url,
			resourceType: uploadResult.resource_type || "auto",
			format: uploadResult.format,
			bytes: uploadResult.bytes,
			originalFilename: uploadResult.original_filename,
			width: uploadResult.width,
			height: uploadResult.height,
		});
		return completeResponse.data.file;
	},
	{
		condition: ({ file }) => !!file,
	}
);

export const getDownloadUrl = createAsyncThunk("files/getDownloadUrl", async (fileId) => {
	const res = await api.get(`/api/files/${fileId}/download`);
	return res.data.downloadUrl;
});

export const filesSlice = createSlice({
	name: "files",
	initialState,
	reducers: {
		clearFiles: (state) => {
			state.files = [];
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchFiles.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchFiles.fulfilled, (state, action) => {
				state.loading = false;
				state.files = action.payload;
			})
			.addCase(fetchFiles.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message;
			})
			.addCase(uploadFile.pending, (state) => {
				state.uploading = true;
				state.error = null;
			})
			.addCase(uploadFile.fulfilled, (state, action) => {
				state.uploading = false;
				if (action.payload) {
					state.files = [action.payload, ...state.files.filter((file) => file._id !== action.payload._id)];
				}
			})
			.addCase(uploadFile.rejected, (state, action) => {
				state.uploading = false;
				state.error = action.error.message;
			});
	},
});

export const { clearFiles } = filesSlice.actions;

export default filesSlice.reducer;
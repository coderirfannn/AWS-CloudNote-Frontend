import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getDownloadUrl, uploadFile } from "../stores/filesReducer";

const FileManager = () => {
	const dispatch = useDispatch();
	const fileInputRef = useRef(null);
	const files = useSelector((state) => state.files.files);
	const uploading = useSelector((state) => state.files.uploading);
	const loading = useSelector((state) => state.files.loading);
	const fileError = useSelector((state) => state.files.error);
	const [selectedFile, setSelectedFile] = useState(null);
	const [localMessage, setLocalMessage] = useState("");
	const [busyFileId, setBusyFileId] = useState(null);

	const handleSelectFile = (event) => {
		const file = event.target.files?.[0] || null;
		setSelectedFile(file);
		setLocalMessage("");
	};

	const handleUpload = async (event) => {
		event.preventDefault();
		if (!selectedFile) {
			setLocalMessage("Choose a file first.");
			return;
		}

		try {
			setLocalMessage("Uploading file to Cloudinary...");
			await dispatch(uploadFile({ file: selectedFile })).unwrap();
			setLocalMessage("Upload complete.");
			setSelectedFile(null);
			if (fileInputRef.current) {
				fileInputRef.current.value = "";
			}
		} catch (error) {
			console.error(error);
			setLocalMessage("Upload failed.");
		}
	};

	const handleDownload = async (fileId) => {
		try {
			setBusyFileId(fileId);
			setLocalMessage("Preparing download...");
			const downloadUrl = await dispatch(getDownloadUrl(fileId)).unwrap();
			window.open(downloadUrl, "_blank", "noopener,noreferrer");
		} catch (error) {
			console.error(error);
			setLocalMessage("Download failed.");
		} finally {
			setBusyFileId(null);
		}
	};

	return (
		<div className="surface">
			<div className="surface-header">
				<div>
					<p className="section-title">File vault</p>
					<p className="section-meta">Upload to Cloudinary and keep downloads behind authenticated app checks.</p>
				</div>
			</div>
			<div className="surface-body space-y-5">
				{fileError ? <div className="alert-error">{fileError}</div> : null}
				<form onSubmit={handleUpload} className="space-y-4">
				<input
					ref={fileInputRef}
					type="file"
					onChange={handleSelectFile}
					className="block w-full text-sm text-text file:mr-4 file:rounded-xl file:border-0 file:bg-accent file:px-4 file:py-2 file:text-slate-950 file:font-semibold hover:file:bg-sky-300"
				/>
				<div className="flex items-center justify-between gap-3">
					<p className="text-sm text-muted">
						{selectedFile ? selectedFile.name : "No file selected"}
					</p>
					<button
						type="submit"
						disabled={uploading}
						className="button-primary"
					>
						{uploading ? "Uploading..." : "Upload to S3 Bucket"}
					</button>
				</div>
				</form>

				{localMessage ? <p className="text-sm text-muted">{localMessage}</p> : null}

				<div>
					<div className="mb-3 flex items-center justify-between">
						<h3 className="section-title">Your uploaded files</h3>
						<span className="text-xs uppercase tracking-[0.18em] text-muted">{files.length} items</span>
					</div>
				{loading ? (
					<div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-muted">
						<span className="loading-ring" /> Loading files...
					</div>
				) : files.length ? (
					<ul className="space-y-3">
						{files.map((file) => (
							<li key={file._id} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-white/20 hover:bg-white/7">
								<div>
									<p className="font-semibold text-white">{file.originalName}</p>
									<p className="text-sm text-muted">
										{file.type} · {(file.size / 1024).toFixed(1)} KB · {file.status}
									</p>
								</div>
								<button
									type="button"
									onClick={() => handleDownload(file._id)}
									disabled={busyFileId === file._id}
									className="button-secondary"
								>
									{busyFileId === file._id ? "Preparing..." : "Download"}
								</button>
							</li>
						))}
					</ul>
				) : (
						<div className="empty-state">No files uploaded yet. Pick a document, image, or assignment and send it to S3 Bucket.</div>
				)}
			</div>
			</div>
		</div>
	);
};

export default FileManager;
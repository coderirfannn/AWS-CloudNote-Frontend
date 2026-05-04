import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CreateForm from "../components/CreateForm";
import FileManager from "../components/FileManager";
import Notes from "../components/Notes";
import UpdateForm from "../components/UpdateForm";
import { fetchNotes } from "../stores/notesReducer";
import { fetchFiles } from "../stores/filesReducer";

const NotesPage = () => {
	const isLoadingNotes = useSelector((state) => state.notes.loading);
	const authUser = useSelector((state) => state.auth.user);
	const filesCount = useSelector((state) => state.files.files.length);
	const notesCount = useSelector((state) => state.notes.notes.length);
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(fetchNotes());
		dispatch(fetchFiles());
	}, [dispatch]);

	if (isLoadingNotes) {
		return (
			<div className="surface flex items-center justify-center px-6 py-16 text-center">
				<span className="loading-ring" />
				<p className="ml-3 text-sm text-muted">Loading your notes workspace...</p>
			</div>
		);
	}

	return (
		<div className="section-stack">
			<section className="page-hero">
				<div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
					<div>
						<span className="kicker">Workspace</span>
						<h1 className="page-title mt-4">Your secure notes desk</h1>
						<p className="page-subtitle">Manage notes and files in one place with direct Cloudinary uploads, private app access, and authenticated downloads.</p>
					</div>
					<div className="flex gap-3">
						<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
							<p className="text-muted">User</p>
							<p className="mt-1 font-semibold text-white">{authUser}</p>
						</div>
						<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
							<p className="text-muted">Notes</p>
							<p className="mt-1 font-semibold text-white">{notesCount}</p>
						</div>
						<div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
							<p className="text-muted">Files</p>
							<p className="mt-1 font-semibold text-white">{filesCount}</p>
						</div>
					</div>
				</div>
			</section>

			<div className="card-grid">
				<div className="section-stack">
					<FileManager />
					<div className="surface">
						<div className="surface-header">
							<div>
								<p className="section-title">Notes</p>
								<p className="section-meta">Create, update, and organize your secure notes.</p>
							</div>
						</div>
						<div className="surface-body">
							<Notes />
						</div>
						<div className="border-t border-white/10 px-5 py-5 sm:px-6">
							<UpdateForm />
							<CreateForm />
						</div>
					</div>
				</div>
				<div className="surface h-fit">
					<div className="surface-header">
						<div>
							<p className="section-title">Focus panel</p>
							<p className="section-meta">The file vault and note composer share the same secure workspace.</p>
						</div>
					</div>
					<div className="surface-body">
						<div className="empty-state">
							Choose a note to edit it, or upload a file to keep attachments in Cloudinary.
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default NotesPage;

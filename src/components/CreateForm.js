import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	createNote as createNoteAsync,
	resetCreateForm,
	setCreateForm,
} from "../stores/notesReducer";

const CreateForm = () => {
	const createForm = useSelector((state) => state.notes.createForm);
	const updateForm = useSelector((state) => state.notes.updateForm);
	const createError = useSelector((state) => state.notes.error);
	const creating = useSelector((state) => state.notes.loading);
	const dispatch = useDispatch();

	const handleCreateNote = async (e) => {
		e.preventDefault();
		try {
			await dispatch(createNoteAsync(createForm)).unwrap();
			dispatch(resetCreateForm());
		} catch (error) {
			console.error(error);
		}
	};

	const updateCreateFormField = (e) => {
		const { name, value } = e.target;
		dispatch(
			setCreateForm({
				...createForm,
				[name]: value,
			})
		);
	};

	return (
		<div>
			{!updateForm._id && (
				<div className="surface">
					<div className="surface-header">
						<div>
							<p className="section-title">Create note</p>
							<p className="section-meta">Write something useful, then save it to your workspace.</p>
						</div>
					</div>
					<div className="surface-body">
						{createError ? <div className="alert-error mb-4">{createError}</div> : null}
						<form onSubmit={handleCreateNote} className="space-y-4">
						<input
							className="input-field"
							onChange={updateCreateFormField}
							value={createForm.title}
							name="title"
							placeholder="Note title"
						/>
						<textarea
							className="textarea-field"
							onChange={updateCreateFormField}
							value={createForm.description}
							name="description"
							placeholder="Write your note here..."
						/>
						<button
							type="submit"
							className="button-primary w-full"
							disabled={creating}
						>
							{creating ? (
								<>
									<span className="loading-ring" />
									Saving...
								</>
							) : (
								"Create note"
							)}
						</button>
						</form>
					</div>
				</div>
			)}
		</div>
	);
};

export default CreateForm;

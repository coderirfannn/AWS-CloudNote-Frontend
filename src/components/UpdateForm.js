import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	resetUpdateForm,
	setUpdateForm,
	updateNoteAsync,
} from "../stores/notesReducer";

const UpdateForm = () => {
	const updateForm = useSelector((state) => state.notes.updateForm);
	const updateError = useSelector((state) => state.notes.error);
	const updating = useSelector((state) => state.notes.loading);
	const dispatch = useDispatch();

	const handleUpdateFieldChange = (e) => {
		const { name, value } = e.target;
		dispatch(
			setUpdateForm({
				...updateForm,
				[name]: value,
			})
		);
	};

	const handleUpdateNote = async (e) => {
		e.preventDefault();
		try {
			await dispatch(updateNoteAsync(updateForm)).unwrap();
			dispatch(resetUpdateForm());
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div>
			{updateForm._id && (
				<div className="surface">
					<div className="surface-header">
						<div>
							<p className="section-title">Update note</p>
							<p className="section-meta">Edit the selected note and save your changes.</p>
						</div>
						<button className="button-secondary px-3 py-2 text-xs" type="button" onClick={() => dispatch(resetUpdateForm())}>
							Close
						</button>
					</div>
					<div className="surface-body">
						{updateError ? <div className="alert-error mb-4">{updateError}</div> : null}
						<form onSubmit={handleUpdateNote} className="space-y-4">
						<input
							className="input-field"
							onChange={handleUpdateFieldChange}
							value={updateForm.title}
							name="title"
							placeholder="Note title"
						/>
						<textarea
							className="textarea-field"
							onChange={handleUpdateFieldChange}
							value={updateForm.description}
							name="description"
							placeholder="Write your note here..."
						/>
						<button
							type="submit"
							className="button-primary w-full"
							disabled={updating}
						>
							{updating ? (
								<>
									<span className="loading-ring" />
									Updating...
								</>
							) : (
								"Update note"
							)}
						</button>
						</form>
					</div>
				</div>
			)}
		</div>
	);
};

export default UpdateForm;

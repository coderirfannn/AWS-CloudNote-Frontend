import React from "react";
import { useDispatch } from "react-redux";
import { deleteNoteAsync, setUpdateForm } from "../stores/notesReducer";

const Note = ({ note }) => {
	const dispatch = useDispatch();

	const handleDeleteNote = async (id) => {
		try {
			await dispatch(deleteNoteAsync(id)).unwrap();
		} catch (error) {
			console.error(error);
		}
	};

	const toggleUpdate = (note) => {
		const { _id, title, description } = note;
		dispatch(
			setUpdateForm({
				_id,
				title,
				description,
			})
		);
	};

	return (
			<div key={note._id} className="card-note">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="kicker">Note</p>
					<h3 className="mt-3 text-lg font-semibold text-white">{note.title}</h3>
				</div>
				<button
					className="button-secondary px-3 py-2 text-xs"
					onClick={() => toggleUpdate(note)}
				>
					Edit
				</button>
			</div>
			<p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-muted">{note.description}</p>
			<div className="mt-5 flex flex-wrap gap-3">
				<button
					className="button-danger"
					onClick={() => handleDeleteNote(note._id)}
				>
					Delete note
				</button>
			</div>
		</div>
	);
};

export default Note;

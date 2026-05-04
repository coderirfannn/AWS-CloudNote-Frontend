import React from "react";
import { useSelector } from "react-redux";

import Note from "./Note";

const Notes = () => {
	const notes = useSelector((state) => state.notes.notes);

	return (
		<div>
			{notes && notes.length ? (
				<div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
					{notes.map((note, index) => {
						return <Note note={note} key={note._id || index} />;
					})}
				</div>
			) : (
				<div className="empty-state">
					No notes yet. Create your first note to start building your workspace.
				</div>
			)}
		</div>
	);
};

export default Notes;

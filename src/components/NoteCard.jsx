import React from "react";
import { useDispatch } from "react-redux";
import { deleteNote } from "../features/notes/notesSlice";

const NoteCard = ({ note }) => {
  const tagColors = [
    "bg-indigo-100 text-indigo-600",
    "bg-green-100 text-green-600",
    "bg-yellow-100 text-yellow-600",
    "bg-pink-100 text-pink-600",
  ];
  const disPatch = useDispatch();
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg p-4 flex flex-col justify-between transition">
      <div>
        <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-1">
          {note.title}
        </h2>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {note.content}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {note.tags.map((tag, index) => (
            <span
              key={tag}
              className={`text-xs px-2 py-1 rounded ${tagColors[index % tagColors.length]}`}
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
      <button
        onClick={() => disPatch(deleteNote(note.id))}
        className="text-sm text-red-500 hover:text-red-700 self-end"
      >
        Delete
      </button>
    </div>
  );
};

export default NoteCard;

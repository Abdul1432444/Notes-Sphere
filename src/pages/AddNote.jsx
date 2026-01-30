import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addNote } from "../features/notes/notesSlice";

const AddNote = () => {
  const disPatch = useDispatch();
  const navigate = useNavigate();

  //   controlled form
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  //   handle forms
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    // remove comma from tags
    const tagsArray = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    disPatch(addNote({ title, content, tags: tagsArray }));

    // reset form

    setTitle("");
    setContent("");
    setTags("");
    // navigate to notes page
    navigate("/");
  };
  return (
    <div className="bg-white rounded-lg shadow p-6 w-full max-w-lg mx-auto my-8">
      <div className="bg-white rounded-lg shadow p-6 w-full max-w-lg">
        <h1 className="text-xl font-bold text-gray-800 mb-4">Add New Note</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="border border-gray-300 rounded p-2 h-32 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            type="submit"
            className="bg-amber-600 cursor-pointer text-white py-2 rounded  hover:bg-green-600 transition "
          >
            Add Note
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddNote;

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/notes/notesSlice";

const SearchBar = () => {
  const disPatch = useDispatch();
  const searchTerm = useSelector((state) => state.notes.searchTerm);
  return (
    <input
      type="text"
      placeholder="Search notes..."
      value={searchTerm}
      onChange={(e) => disPatch(setSearchTerm(e.target.value))}
      className="border border-gray-300 rounded p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    />
  );
};

export default SearchBar;

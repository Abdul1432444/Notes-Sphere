import { useDispatch, useSelector } from "react-redux";
import { setActiveTag } from "../features/notes/notesSlice";

const TagFilter = () => {
  const dispatch = useDispatch();
  const { notes, activeTag } = useSelector((state) => state.notes);

  // Get unique tags from notes
  const uniqueTags = Array.from(new Set(notes.flatMap((note) => note.tags)));

  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {/* All button */}
      <button
        onClick={() => dispatch(setActiveTag("all"))}
        className={`px-3 py-1 rounded ${
          activeTag === "all"
            ? "bg-amber-600 text-white"
            : "bg-gray-200 text-gray-700"
        }`}
      >
        All
      </button>

      {/* Tag buttons */}
      {uniqueTags.map((tag) => (
        <button
          key={tag}
          onClick={() => dispatch(setActiveTag(tag))}
          className={`px-3 py-1 rounded cursor-pointer ${
            activeTag === tag
              ? "bg-amber-600 text-white "
              : "bg-gray-200 text-gray-700"
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
};

export default TagFilter;

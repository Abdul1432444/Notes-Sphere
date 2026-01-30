import { useSelector } from "react-redux";
import NoteCard from "../components/NoteCard";
import { use } from "react";
import { selectFilteredNotes } from "../features/notes/notesSelector";
import SearchBar from "../components/SearchBar";
import TagFilter from "../components/TagFilter";
import ExportNotes from "../components/ExportNotes";

const Notes = () => {
  const filteredNotes = useSelector(selectFilteredNotes);

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Notes</h1>

        {/* Search + Filter */}
        <SearchBar />
        <TagFilter />
        <ExportNotes />
        {/* Notes Grid */}
        {filteredNotes.length === 0 ? (
          <p className="text-gray-500">No notes found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notes;

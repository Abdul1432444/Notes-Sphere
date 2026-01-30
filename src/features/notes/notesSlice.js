import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  notes: [], // all notes stored here
  searchTerm: "", // used later for search
  activeTag: "all", // used later for tag filtering
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: {
      reducer(state, action) {
        state.notes.push(action.payload);
      },
      prepare({ title, content, tags }) {
        return {
          payload: {
            id: nanoid(),
            title,
            content,
            tags,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    // remove note by id
    deleteNote(state, action) {
      state.notes = state.notes.filter((note) => note.id !== action.payload);
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setActiveTag(state, action) {
      state.activeTag = action.payload;
    },
  },
});
export const { addNote, deleteNote, setSearchTerm, setActiveTag } =
  notesSlice.actions;
export default notesSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import notesReducer from "../features/notes/notesSlice";

// Load notes from localStorage if exists
const persistedNotes = localStorage.getItem("notesAppState")
  ? JSON.parse(localStorage.getItem("notesAppState"))
  : undefined;

export const store = configureStore({
  reducer: {
    notes: notesReducer,
  },
  preloadedState: persistedNotes ? { notes: persistedNotes } : undefined,
});

// Subscribe to save state to localStorage
store.subscribe(() => {
  localStorage.setItem("notesAppState", JSON.stringify(store.getState().notes));
});

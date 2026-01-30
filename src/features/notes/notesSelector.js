import { createSelector } from "@reduxjs/toolkit";

/*
createSelector:
- Memoizes the result
- Returns SAME reference if inputs haven't changed
- Prevents unnecessary re-renders
*/

const selectNotesState = (state) => state.notes;

export const selectFilteredNotes = createSelector(
  [selectNotesState],
  (notesState) => {
    const { notes, searchTerm, activeTag } = notesState;

    return notes.filter((note) => {
      const tagMatch = activeTag === "all" || note.tags.includes(activeTag);

      const searchMatch =
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase());

      return tagMatch && searchMatch;
    });
  },
);

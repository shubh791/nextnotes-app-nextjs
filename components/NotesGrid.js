"use client";

import NoteCard from "./NoteCard";

export default function NotesGrid({ notes }) {

  if (!notes || notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">

        <h2 className="text-xl font-semibold text-gray-200">
          No notes yet
        </h2>

        <p className="text-sm text-gray-400 mt-3 max-w-md">
          Start by creating your first note. Your notes will appear here in a beautiful grid layout.
        </p>

      </div>
    );
  }

  return (
    <div
      className="
      grid
      gap-8
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      xl:grid-cols-4
      items-start
      "
    >
      {notes.map((note) => (
        <NoteCard key={note._id} note={note} />
      ))}
    </div>
  );
}
import NotesGrid from "@/components/NotesGrid";
import AddNoteForm from "@/components/AddNoteForm";

async function getNotes() {
  const res = await fetch("http://localhost:3000/api/notes", {
    cache: "no-store",
  });

  return res.json();
}

export default async function Home() {

  const notes = await getNotes();

  return (
    <div className="min-h-screen br from-[#020617] via-[#0f172a] to-[#1e293b]">

      {/* Header */}
      <div className="border-b border-yellow-500/30 backdrop-blur bg-white/5">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="text-3xl font-semibold text-yellow-400 tracking-wide">
            Notes App(next.js)
          </h1>

          <span className="text-sm text-gray-300">
            Total Notes: {notes.length}
          </span>

        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-12">

        <AddNoteForm />

        <div className="mt-12">
          <NotesGrid notes={notes} />
        </div>

      </div>

    </div>
  );
}
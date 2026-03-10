"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function EditNoteModal({ note, open, setOpen }) {

  const router = useRouter();

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = async (e) => {
    e.preventDefault();

    await fetch(`/api/notes/${note._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });

    toast.success("Note updated");

    setOpen(false);
    router.refresh();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur">

      <div
        className="
        bg-[#020617]
        border border-white/10
        w-[90%]
        max-w-lg
        rounded-xl
        shadow-2xl
        p-6
        relative
        "
      >

        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 text-gray-400 hover:text-white"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold text-white mb-5">
          Edit Note
        </h2>

        <form onSubmit={handleUpdate} className="space-y-4">

          <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Note title"
            className="
            w-full
            px-4
            py-2
            rounded-lg
            bg-[#020617]
            border border-white/10
            text-white
            placeholder-gray-500
            focus:outline-none
            focus:ring-2
            focus:ring-yellow-400
            "
          />

          <textarea
            value={content}
            onChange={(e)=>setContent(e.target.value)}
            placeholder="Write your note..."
            className="
            w-full
            px-4
            py-2
            rounded-lg
            h-28
            bg-[#020617]
            border border-white/10
            text-white
            placeholder-gray-500
            focus:outline-none
            focus:ring-2
            focus:ring-yellow-400
            "
          />

          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={()=>setOpen(false)}
              className="
              px-4
              py-2
              rounded-lg
              border border-white/10
              text-gray-300
              hover:bg-white/5
              transition
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
              px-5
              py-2
              rounded-lg
              bg-yellow-400
              text-black
              font-medium
              hover:bg-yellow-300
              transition
              "
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}
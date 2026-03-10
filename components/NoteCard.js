"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import EditNoteModal from "./EditNoteModal";

export default function NoteCard({ note }) {

  const router = useRouter();

  const [open,setOpen]=useState(false);
  const [deleteOpen,setDeleteOpen]=useState(false);

  const handleDelete = async () => {

    await fetch(`/api/notes/${note._id}`,{
      method:"DELETE"
    });

    toast.success("Note deleted");

    setDeleteOpen(false);

    router.refresh();
  };

  return(
    <>
      <div
        className="
        relative
        bg-white/5
        backdrop-blur-md
        border border-white/10
        rounded-xl
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-yellow-400/20
        hover:border-yellow-400/40
        flex
        flex-col
        justify-between
        min-h-47.5
        group
      "
      >

        {/* Content */}
        <div>

          <h2 className="font-semibold text-lg text-white mb-2 line-clamp-1">
            {note.title}
          </h2>

          <p className="text-gray-300 text-sm line-clamp-4">
            {note.content}
          </p>

        </div>


        {/* Buttons */}
        <div className="flex gap-3 mt-6">

          <button
            onClick={()=>setOpen(true)}
            className="
            flex items-center gap-1
            text-xs
            px-3 py-1.5
            rounded-md
            bg-blue-500/20
            text-blue-300
            hover:bg-blue-500/40
            transition
            "
          >
            ✏ Edit
          </button>

          <button
            onClick={()=>setDeleteOpen(true)}
            className="
            flex items-center gap-1
            text-xs
            px-3 py-1.5
            rounded-md
            bg-red-500/20
            text-red-300
            hover:bg-red-500/40
            transition
            "
          >
            🗑 Delete
          </button>

        </div>

      </div>


      {/* Edit Modal */}
      <EditNoteModal
        note={note}
        open={open}
        setOpen={setOpen}
      />


      {/* Delete Modal */}
      {deleteOpen && (

        <div className="fixed inset-0 bg-black/60 backdrop-blur flex items-center justify-center z-50">

          <div className="bg-[#020617] border border-white/10 rounded-xl p-6 w-[90%] max-w-sm shadow-xl">

            <h2 className="text-lg font-semibold text-white mb-3">
              Delete Note
            </h2>

            <p className="text-sm text-gray-400 mb-6">
              Are you sure you want to delete this note?
            </p>

            <div className="flex justify-end gap-3">

              <button
                onClick={()=>setDeleteOpen(false)}
                className="
                px-4 py-2
                rounded-md
                border border-white/10
                text-gray-300
                hover:bg-white/5
                transition
                "
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="
                px-4 py-2
                rounded-md
                bg-red-500
                text-white
                hover:bg-red-600
                transition
                "
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      )}

    </>
  );
}
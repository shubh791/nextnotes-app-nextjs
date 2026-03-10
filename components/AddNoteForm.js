"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddNoteForm() {

  const router = useRouter();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      const res = await fetch("/api/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (!res.ok) throw new Error("Failed to create note");

      setTitle("");
      setContent("");

      toast.success("Note added");

      router.refresh();

    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
      bg-white/5
      backdrop-blur
      border border-white/10
      shadow-xl
      rounded-xl
      p-6
      space-y-4
      "
    >

      <input
        type="text"
        placeholder="Note title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="
        w-full
        rounded-lg
        px-4
        py-2
        bg-[#020617]
        border border-white/10
        text-white
        placeholder-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-yellow-400
        "
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="
        w-full
        rounded-lg
        px-4
        py-2
        h-24
        bg-[#020617]
        border border-white/10
        text-white
        placeholder-gray-400
        focus:outline-none
        focus:ring-2
        focus:ring-yellow-400
        "
      />

      <button
        type="submit"
        className="
        bg-yellow-400
        text-black
        font-medium
        px-6
        py-2
        rounded-lg
        hover:bg-yellow-300
        transition
        "
      >
        Add Note
      </button>

    </form>
  );
}
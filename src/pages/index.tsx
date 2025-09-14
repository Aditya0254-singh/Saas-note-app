import { useState } from "react";
import NotesList from "../components/NotesList";

export default function Home() {
  const [content, setContent] = useState("");

  const addNote = async () => {
    await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, userId: 1 }),
    });
    setContent("");
    window.location.reload();
  };

  return (
    <div className="max-w-lg mx-auto py-10">
      <h1 className="text-2xl font-bold mb-4">My Notes</h1>
      <div className="flex space-x-2 mb-6">
        <input
          className="border rounded p-2 flex-1"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a note..."
        />
        <button
          onClick={addNote}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>
      <NotesList />
    </div>
  );
}

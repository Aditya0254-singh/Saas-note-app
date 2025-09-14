import { useEffect, useState } from "react";

interface Note {
  id: number;
  content: string;
  createdAt: string;
}

export default function NotesList() {
  const [notes, setNotes] = useState<Note[]>([]);

  useEffect(() => {
    fetch("/api/notes")
      .then((res) => res.json())
      .then(setNotes);
  }, []);

  return (
    <div className="space-y-3">
      {notes.map((note) => (
        <div key={note.id} className="p-3 rounded-lg border">
          <p>{note.content}</p>
          <small className="text-gray-500">{new Date(note.createdAt).toLocaleString()}</small>
        </div>
      ))}
    </div>
  );
}

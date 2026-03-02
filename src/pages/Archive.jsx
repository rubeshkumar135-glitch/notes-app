import { getNotes, saveNotes } from "../utils/localStorage";
import { useState, useEffect } from "react";

const Archive = () => {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    loadArchivedNotes();
  }, []);

  const loadArchivedNotes = () => {
    const archived = getNotes().filter(
      n => n.archived && !n.trashed
    );
    setNotes(archived);
  };

  const unarchive = (id) => {
    const allNotes = getNotes();

    const updatedNotes = allNotes.map(note =>
      note.id === id
        ? { ...note, archived: false }
        : note
    );

    saveNotes(updatedNotes);

    loadArchivedNotes(); // reload archived list
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mp-10 font-bold text-center">Archived Notes</h2>

      {notes.length === 0 && <p className="text-center">No archived notes</p>}

      {notes.map(note => (
        <div key={note.id} className="border p-4 mt-4">
          <h3>{note.title}</h3>
          <p>{note.description}</p>

          <button
            onClick={() => unarchive(note.id)}
            className="text-blue-500 mt-2"
          >
            Unarchive
          </button>
        </div>
      ))}
    </div>
  );
};

export default Archive;
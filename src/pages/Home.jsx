import { useState, useEffect } from "react";
import { getNotes, saveNotes } from "../utils/localStorage";
import SearchBar from "../components/SearchBar";
import NoteForm from "../components/NoteFrom";
import NoteCard from "../components/NoteCard";

const Home = () => {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  // Load notes
  useEffect(() => {
    const storedNotes = getNotes();
    setNotes(storedNotes);
  }, []);

  // Auto save when notes change
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Add Note
  const addNote = (note) => {
    const newNote = {
      id: Date.now(),
      ...note,
      pinned: false,
      archived: false,
      trashed: false,
      createdAt: new Date().toISOString(),
      updatedAt: null,
    };

    setNotes(prev => [...prev, newNote]);
  };

  // ✅ Improved Update Logic
  const updateNote = (id, updatedData) => {
    setNotes(prev =>
      prev.map(note =>
        note.id === id
          ? {
              ...note,
              ...updatedData,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );
  };

  const filteredNotes = notes
    .filter(n => !n.archived && !n.trashed)
    .filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => b.pinned - a.pinned);

  return (
    <div className="p-6">
      <SearchBar setSearch={setSearch} />
      <NoteForm addNote={addNote} />
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {filteredNotes.map(note => (
          <NoteCard
            key={note.id}
            note={note}
            updateNote={updateNote}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Archive from "./pages/Archive";
import Trash from "./pages/Trash";
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import { getNotes, saveNotes } from "./utils/localStorage";

function App() {
   const [notes, setNotes] = useState([]);

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home notes={notes} setNotes={setNotes} />} />
        <Route path="/archive" element={<Archive notes={notes} setNotes={setNotes}/>} />
        <Route path="/trash" element={<Trash notes={notes} setNotes={setNotes} />} />
      </Routes>
    </Router>
  );
}

export default App;
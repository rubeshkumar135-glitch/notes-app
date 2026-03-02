export const getNotes = () => {
  try {
    const data = localStorage.getItem("notes");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error reading notes:", error);
    return [];
  }
};

export const saveNotes = (notes) => {
  try {
    localStorage.setItem("notes", JSON.stringify(notes));
  } catch (error) {
    console.error("Error saving notes:", error);
  }
};
import { useState } from "react";

const NoteCard = ({ note, updateNote }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [description, setDescription] = useState(note.description);

  const handleSave = () => {
    updateNote(note.id, { title, description });
    setIsEditing(false);
  };

  return (
    <div className="bg-white p-4 shadow rounded relative">

      {/* Pin Icon */}
      {note.pinned && (
        <span className="absolute top-2 right-2 text-yellow-500">
          📌
        </span>
      )}

      {/* Edit Mode */}
      {isEditing ? (
        <>
          <input
            className="border p-2 w-full mb-2 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            className="border p-2 w-full mb-2 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex gap-3 mt-2 text-sm">
            <button
              onClick={handleSave}
              className="text-green-600"
            >
              Save
            </button>

            <button
              onClick={() => setIsEditing(false)}
              className="text-gray-500"
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          {/* Normal View */}
          <h3 className="font-bold">{note.title}</h3>
          <p className="text-sm mt-2">{note.description}</p>

          {/* Tags */}
          <div className="mt-2">
            {note.tags?.map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-gray-200 px-2 py-1 mr-1 rounded"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-3 text-sm">
            <button
              onClick={() =>
                updateNote(note.id, { pinned: !note.pinned })
              }
            >
              Pin
            </button>

            <button
              onClick={() =>
                updateNote(note.id, { archived: true })
              }
            >
              Archive
            </button>

             <button
              onClick={() => setIsEditing(true)}
            >
              Edit
            </button>

            <button
              onClick={() =>
                updateNote(note.id, { trashed: true })
              }
            >
              Delete
            </button>

           
          </div>
        </>
      )}
    </div>
  );
};

export default NoteCard;
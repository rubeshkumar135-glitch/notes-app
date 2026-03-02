import { useState } from "react";

const SearchBar = ({ setSearch, setSelectedTag, allTags = [] }) => {
  const [input, setInput] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setInput(value);
    setSearch(value);
  };

  return (
    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
      
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search notes by title or description..."
        value={input}
        onChange={handleSearch}
        className="w-full md:w-1/2 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* Tag Filter Dropdown */}
      {allTags.length > 0 && (
        <select
          onChange={(e) => setSelectedTag(e.target.value)}
          className="px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Filter by Tag</option>
          {allTags.map((tag, index) => (
            <option key={index} value={tag}>
              #{tag}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default SearchBar;
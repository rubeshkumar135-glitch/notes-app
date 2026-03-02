import { NavLink } from "react-router-dom";

const Navbar = ({ notes = [] }) => {
  const activeClass = "text-blue-600 font-semibold";
  const normalClass = "text-gray-600 hover:text-blue-500";

  const activeNotes = notes.filter(n => !n.archived && !n.trashed).length;
  const archivedNotes = notes.filter(n => n.archived && !n.trashed).length;
  const trashedNotes = notes.filter(n => n.trashed).length;

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <h1 className="md:text-2xl font-bold text-blue-600">
        📝 Notes App
      </h1>

      {/* Navigation Links */}
      <div className="flex gap-6 items-center text-sm md:text-base">
        
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? activeClass : normalClass
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/archive"
          className={({ isActive }) =>
            isActive ? activeClass : normalClass
          }
        >
          Archive
        </NavLink>


      </div>
    </nav>
  );
};

export default Navbar;
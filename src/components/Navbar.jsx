import { Link, useLocation } from "react-router-dom";

/*
Link:
- Used instead of <a> for SPA navigation
- Prevents full page reloads
*/

const Navbar = () => {
  const location = useLocation();

  const linkStyle = (path) =>
    location.pathname === path
      ? "bg-white text-indigo-600 px-3 py-1 rounded font-semibold"
      : "hover:bg-indigo-500 px-3 py-1 rounded transition";

  return (
    <nav className="bg-amber-600 p-4 text-white flex justify-between items-center">
      <h1 className="font-bold text-lg">NoteSphere</h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-gray-200 transition">
          Notes
        </Link>
        <Link to="/add" className="hover:text-gray-200 transition">
          Add Note
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          🏃 Run for Alzheimer’s
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          {!user && (
            <Link to="/register" className="hover:text-blue-400 transition">
              Register
            </Link>
          )}

          {user && (
            <>
              <Link to="/profile" className="hover:text-blue-400 transition">
                Profile
              </Link>
              <Link to="/purchase" className="hover:text-blue-400 transition">
                Purchase
              </Link>
            </>
          )}

          {user?.role === "ADMIN" && (
            <Link to="/admin" className="hover:text-blue-400 transition">
              Admin
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg transition">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-4 bg-gray-800">
          <Link to="/" onClick={() => setMenuOpen(false)}>
            Home
          </Link>

          {!user && (
            <Link to="/register" onClick={() => setMenuOpen(false)}>
              Register
            </Link>
          )}

          {user && (
            <>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>
                Profile
              </Link>
              <Link to="/purchase" onClick={() => setMenuOpen(false)}>
                Purchase
              </Link>
            </>
          )}

          {user?.role === "ADMIN" && (
            <Link to="/admin" onClick={() => setMenuOpen(false)}>
              Admin
            </Link>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <Link to="/login">
              <button className="bg-blue-500 px-4 py-2 rounded-lg">
                Login
              </button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
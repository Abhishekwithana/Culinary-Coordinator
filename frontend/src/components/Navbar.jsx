import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const token = localStorage.getItem("token");

  let user = null;
  try {
    const stored = localStorage.getItem("user");
    user = stored ? JSON.parse(stored) : null;
  } catch {
    user = null;
  }
console.log("USER FROM LOCALSTORAGE:", user);
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const navLinks = [
    { path: "/items", label: "Browse Items" },
    { path: "/favorites", label: "Favorites" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500 text-white">
            🍽️
          </div>
          <span className="text-xl font-serif font-semibold text-gray-800">
            Culinary Coordinator
          </span>
        </Link>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-md text-sm font-medium transition 
                ${
                  location.pathname === link.path
                    ? "bg-orange-100 text-orange-600"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="relative">
          {token ? (
            <>
              {/* USER BUTTON */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(!open);
                }}
                className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-gray-100"
              >
                {/* 👤 ICON */}
                <div className="h-9 w-9 flex items-center justify-center rounded-full bg-orange-500 text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20 21a8 8 0 1 0-16 0" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>

              </button>

              {/* DROPDOWN */}
              {open && (
                <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg overflow-hidden z-50">

                  <Link
                    to="/items"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-sm text-black hover:bg-gray-300"
                  >
                    Browse Items
                  </Link>

                  <Link
                    to="/favorites"
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 text-sm text-black hover:bg-gray-300"
                  >
                    My Favorites
                  </Link>

                  <div className="border-t" />

                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 text-sm text-red-700 hover:bg-red-300"
                  >
                    Sign Out
                  </button>

                </div>
              )}
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/login"
                className="text-gray-600 hover:text-orange-500"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
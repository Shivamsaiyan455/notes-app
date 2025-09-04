// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ make sure react-router-dom is installed

const Navbar = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "";
  }, [darkMode]);

  return (
    <nav className="navbar">
      <h2 className="navbar-brand">Notes App</h2>
      <div className="navbar-nav">
        <button
          className="btn btn-secondary"
          onClick={() => navigate("/")}
        >
          Dashboard
        </button>

        {/* Toggle Switch */}
        <div className="toggle-switch">
          <input
            type="checkbox"
            id="themeToggle"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <label htmlFor="themeToggle"></label>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React from "react";
import { Link } from "react-router-dom";
import "../pages/css/navbar.css"; // ✅ New CSS for Navbar
const Navbar = () => {
  return (
    <nav className="navbar">

      <h2 className="logo">🗳️ Voting App</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>

    </nav>
  );
};

export default Navbar;

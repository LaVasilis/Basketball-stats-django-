import React from "react";
import { Link, useNavigate } from "react-router-dom";
import '../styles/NavBar.css'; 

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token"); // Check if user is logged in

  const handleLogout = () => {
    localStorage.removeItem("access_token"); // Remove token from storage
    navigate("/login"); // Redirect to login page
  };

  return (
    <nav className="navbar">
  <h2 className="navbar-brand"> Basketball Stats Manager</h2>
  <div>
    {token ? (
      <>
        <Link to="/home" className="navbar-link">Home</Link>
        <Link to="/mystats" className="navbar-link">My Stats</Link>
        <Link to="/settings" className="navbar-link">Settings</Link>
        <button onClick={handleLogout} className="primary-button">LOG OUT</button>
      </>
    ) : (
      <>
        <button onClick={handleLogout} className="primary-button">Logout</button>
      </>
    )}
  </div>
</nav>
  );
};




export default Navbar;

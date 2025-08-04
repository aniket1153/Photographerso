// Navbar.js
import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import "./Navbar.css"; // Import the CSS file

const Navbar = () => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);
  const { token, setToken, userData } = useContext(AppContext);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(false);
    navigate("/login");
  };

  return (
    <div className="navbar">
      <img
        onClick={() => navigate("/")}
        className="navbar-logo"
        src={assets.logo}
        alt="Logo"
      />
      <ul className="navbar-links">
        <NavLink to="/" activeClassName="active-link">
          <li>Home</li>
        </NavLink>
        <NavLink to="/doctors" activeClassName="active-link">
          <li>All Photographers</li>
        </NavLink>
        <NavLink to="/about" activeClassName="active-link">
          <li>About</li>
        </NavLink>
        <NavLink to="/contact" activeClassName="active-link">
          <li>Contact</li>
        </NavLink>
      </ul>

      <div className="navbar-menu-btn">
        {token && userData ? (
          <div className="navbar-user-profile">
            <img className="w-8" src={userData.image} alt="User" />
            <img className="w-2.5" src={assets.dropdown_icon} alt="Dropdown" />
            <div className="navbar-dropdown">
              <p onClick={() => navigate("/my-profile")}>My Profile</p>
              <p onClick={() => navigate("/my-appointments")}>My Appointments</p>
              <p onClick={logout}>Logout</p>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="navbar-create-account"
          >
            Create account
          </button>
        )}
        <img
          onClick={() => setShowMenu(true)}
          className="navbar-menu-icon"
          src={assets.menu_icon}
          alt="Menu"
        />
      </div>

      {/* Mobile Menu */}
      <div className={`navbar-mobile-menu ${showMenu ? "open" : ""}`}>
        <div className="navbar-mobile-menu-content">
          <img src={assets.logo} className="navbar-logo" alt="Logo" />
          <img
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            className="w-7"
            alt="Close Menu"
          />
          <ul>
            <NavLink onClick={() => setShowMenu(false)} to="/">
              <p>HOME</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/doctors">
              <p>ALL PHOTOGRAPHERS</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/about">
              <p>ABOUT</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/contact">
              <p>CONTACT</p>
            </NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

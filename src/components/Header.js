import React, { useState } from "react";
import "../styles/Header.css";
import SNE_Logo from "../asserts/projects/SNE_Logo.jpg"

import {
  FaBars,
  FaTimes,
  // FaBuilding,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Overview",
      path: "/Overview",
    },
    {
      name: "Mission",
      path: "/Mission",
    },
    {
      name: "Vision",
      path: "/Vision",
    },
    {
      name: "Services",
      path: "/Services",
    },
    {
      name: "Equipments",
      path: "/Equipment",
    },
    {
      name: "Work Force",
      path: "/WorkForcePage",
    },
    {
      name: "Completed Projects",
      path: "/CompletedProjects",
    },
    {
      name: "Ongoing Projects",
      path: "/OngoingProjects",
    },
    {
      name: "Clients",
      path: "/ClientsPage",
    },
    {
      name: "Contact",
      path: "/Contact",
    },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">

      {/* TOP HEADER */}
      <div className="top-header">

        <div
          className="logo-section"
          onClick={() => navigate("/Overview")}
          style={{ cursor: "pointer" }}
        >

          <div className="logo-box">
            <img src={SNE_Logo} alt="SNE"/>
          </div>

          <div>
            <h2>SN ENGINEERS</h2>

            <p>
              Building Tomorrow's Infrastructure
            </p>
          </div>

        </div>

        {/* GET IN TOUCH */}
        <button
          className="contact-btn"
          onClick={() => navigate("/Contact")}
        >
          Get in Touch
        </button>

        {/* MOBILE MENU */}
        <div
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>


      {/* NAVIGATION */}
      <nav className={menuOpen ? "nav active" : "nav"}>

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "active-link" : ""
            }
            onClick={closeMenu}
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

    </header>
  );
};

export default Header;
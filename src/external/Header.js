import React, { useState } from "react";
import "../styles/Header.css";
import { FaBars, FaTimes, FaBuilding } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    "Overview",
    "Mission",
    "Vision",
    "Services",
    "Equipments",
    "Work Force",
    "Completed Projects",
    "Ongoing Projects",
    "Clients",
    "Contact",
  ];

  return (
    <header className="header">

      {/* Top Section */}
      <div className="top-header">

        <div className="logo-section">

          <div className="logo-box">
            <FaBuilding />
          </div>

          <div>
            <h2>SN ENGINEERS</h2>
            <p>Building Tomorrow's Infrastructure</p>
          </div>

        </div>

        <button className="contact-btn">
          Get in Touch
        </button>

        <div
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>

      </div>

      {/* Navigation */}

      <nav className={menuOpen ? "nav active" : "nav"}>

        {menuItems.map((item, index) => (
          <a
            href={`#${item.replace(/\s+/g, "").toLowerCase()}`}
            key={index}
            className={index === 0 ? "active-link" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {item}
          </a>
        ))}

      </nav>

    </header>
  );
};

export default Header;

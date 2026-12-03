import "../styles/Footer.css";
import {
  // FaBuilding,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import SNE_Logo from "../asserts/projects/SNE_Logo.jpg"

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-section">

          <div className="footer-logo">

            <div className="footer-icon">
            <img src={SNE_Logo} alt="SNE"/>
            </div>

            <h2>SN ENGINEERS</h2>

          </div>

          <p>
            Specializing in Plumbing and Firefighting services
            since 2010.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-section">

          <h3>Quick Links</h3>

          <ul>

            <li><a href="#overview">About Us</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#completedprojects">Projects</a></li>
            <li><a href="#clients">Clients</a></li>

          </ul>

        </div>

        {/* Company */}

        <div className="footer-section">

          <h3>Company</h3>

          <ul>

            <li><a href="#mission">Mission</a></li>
            <li><a href="#vision">Vision</a></li>
            <li><a href="#workforce">Work Force</a></li>
            <li><a href="#equipments">Equipments</a></li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-section">

          <h3>Contact Info</h3>

          <ul>

            <li>
              <FaPhoneAlt className="icon" />
              +91 9393392655
            </li>

            <li>
              <FaEnvelope className="icon" />
              snengineers777@gmail.com
            </li>

            <li>
              <FaMapMarkerAlt className="icon" />
              Hyderabad & Tirupati
            </li>

          </ul>

        </div>

      </div>

      <div className="copyright">

        © 2025 SN ENGINEERS. All rights reserved.

      </div>

    </footer>
  );
};

export default Footer;
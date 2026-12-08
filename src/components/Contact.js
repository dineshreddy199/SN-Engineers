import React, { useState } from "react";
import "../styles/Contact.css";

const services = [
  "Plumbing Works",
  "Fire Fighting Systems",
  "Fire Protection Systems",
  // "MEP Services",
  "Maintenance Services",
  "Other",
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
  };

  // const scrollToSection = (id) => {
  //   document.getElementById(id)?.scrollIntoView({
  //     behavior: "smooth",
  //   });
  // };

  return (
    <div className="app">

      {/* ================= HEADER ================= */}
      
      {/* ================= MAIN ================= */}
      <main>
{/* 

        {/* ================= CONTACT HERO ================= */}
        <section id="contact" className="contact-hero">
          <div className="contact-hero-inner">
            <h1>Contact Us</h1>

            <p>
              Get in touch with us for any inquiries, project discussions,
              or partnership opportunities
            </p>
          </div>
        </section>
        {/* ================= CONTACT INFORMATION ================= */}
        <section className="contact-info-section">
          <div className="contact-info-grid">

            {/* Phone */}
            <div className="info-card phone-card">
              <div className="info-icon phone-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="46"
                  height="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2
                    19.79 19.79 0 0 1-8.63-3.07
                    19.5 19.5 0 0 1-6-6
                    19.79 19.79 0 0 1-3.07-8.67
                    A2 2 0 0 1 4.11 2h3
                    a2 2 0 0 1 2 1.72
                    12.84 12.84 0 0 0 .7 2.81
                    2 2 0 0 1-.45 2.11L8.09 9.91
                    a16 16 0 0 0 6 6l1.27-1.27
                    a2 2 0 0 1 2.11-.45
                    12.84 12.84 0 0 0 2.81.7
                    A2 2 0 0 1 22 16.92z"
                  />
                </svg>
              </div>

              <h3>Phone</h3>

              <p>
                +91 9393392655
                <br />
                +91 8106373752
              </p>
            </div>

            {/* Email */}
            <div className="info-card email-card">
              <div className="info-icon email-icon">
                <svg
                  viewBox="0 0 24 24"
                  width="46"
                  height="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                  />

                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>

              <h3>Email</h3>

              <p>
                snengineers777@gmail.com
              </p>

              <span>We reply within 24 hours</span>
            </div>

            {/* Telangana */}
            <div className="info-card telangana-card">
              <div className="info-icon location-icon orange">
                <svg
                  viewBox="0 0 24 24"
                  width="46"
                  height="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10
                    a8 8 0 1 1 16 0z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <h3>Telangana Office</h3>

              <p>
                Flat no 401, Solitaire Nest,
                <br />
                ShilpaPark, Kondapur,
                <br />
                Hyderabad, Telangana-500084
              </p>
            </div>
 
            {/* Andhra */}
            {/* <div className="info-card andhra-card">
              <div className="info-icon location-icon purple">
                <svg
                  viewBox="0 0 24 24"
                  width="46"
                  height="46"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M20 10c0 5-8 12-8 12S4 15 4 10
                    a8 8 0 1 1 16 0z"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>

              <h3>Andhra Office</h3>

              <p>
                Flat no 20-1-471/G/7B,
                <br />
                Korlagunta, Maruthi Nagar,
                <br />
                Tirupati, Andhra Pradesh
              </p>
            </div> */}

          </div> 
        </section>

        {/* ================= CONTACT FORM ================= */}
        <section className="message-section">
          <div className="message-heading">
            <h2>Send Us a Message</h2>

            <p>
              Fill out the form below and our team will get back to you shortly
            </p>
          </div>

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="name">
                  Full Name <span>*</span>
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email Address <span>*</span>
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="form-row">

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number <span>*</span>
                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 XXX XXX XXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">
                  Company / Organization
                </label>

                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Your company name"
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="form-group full-width">
              <label htmlFor="service">
                Service of Interest <span>*</span>
              </label>

              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
              >
                <option value="">Select a service</option>

                {services.map((service) => (
                  <option
                    key={service}
                    value={service}
                  >
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">
                Message <span>*</span>
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                placeholder="Tell us about your project requirements..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="send-button"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2L15 22L11 13L2 9L22 2Z" />
              </svg>

              Send Message
            </button>

          </form>
        </section>

      </main>
    </div>
  );
}

export default Contact;

import React from "react";
import {
  Eye,
  Award,
  Globe,
  Rocket
} from "lucide-react";

import "../styles/Vision.css";
import visionImage from "../asserts/Images/Vision.jpg";

const aspirations = [
  {
    icon: Award,
    title: "Contractor of Choice",
    description:
      "To be the first preference for clients seeking reliable and high-quality MEP services.",
  },
  {
    icon: Globe,
    title: "National Presence",
    description:
      "To expand our footprint across India, delivering excellence in every region we operate.",
  },
  {
    icon: Rocket,
    title: "Ethical Leadership",
    description:
      "To lead with professional and ethical standards, setting standards for the industry.",
  },
];

const Vision = () => {
  return (
    <div className="vision-page">

      {/* Vision Header */}
      <section className="vision-header">
        <Eye className="vision-header-icon" />

        <h2>Our Vision</h2>

        <p>
          To become one of the leading and most reliable
          MEP contracting companies in India.
        </p>
      </section>

      {/* Vision Statement */}
      <section className="vision-statement-section">

        <div className="vision-image-wrapper">
          <img
            src={visionImage}
            alt="Modern commercial building"
            className="vision-building-image"
          />
        </div>

        <div className="vision-content">

          <span className="section-label">
            Vision Statement
          </span>

          <blockquote>
            "We strive to become one of the leading and
            most reliable MEP contracting companies in
            India, continuously conforming to our
            ever-growing professional and ethical
            dimensions as well as quality assurance
            standards to earn the privilege of being your
            contractor of choice."
          </blockquote>

          <p>
            Our vision is built on a foundation of trust,
            integrity, and professional excellence. We aim
            to set benchmarks in the industry not just
            through the scale of our projects, but through
            the quality of our relationships with clients
            and the enduring value we create.
          </p>

        </div>
      </section>

      {/* Aspirations */}
      <section className="vision-aspirations">

        <span className="section-label">
          Our Aspirations
        </span>

        <div className="aspiration-cards">

          {aspirations.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="aspiration-card" key={index}>

                <Icon className="aspiration-icon" />

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>
            );
          })}

        </div>
      </section>

    </div>
  );
};

export default Vision;

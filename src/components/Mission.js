
import React from "react";
import "../styles/Mission.css";
// import missionBuliding from "../assets/mission-building.png";
import missionBuliding from "../asserts/Images/Mission.jpg";

const goals = [
  "Deliver high quality, cost effective works on schedule",
  "Enhance client satisfaction through continuous improvement",
  "Provide professional service that meet the client needs",
  "Deliver a high-quality product with minimal supervision",
  "Provide a timely, organized and efficient approach to the production process",
  "Execute all task in a safe and cost-effective manner",
  "Resolution of complex building design problems",
  "Environmental protection and sustainable practices",
];

function TargetIcon() {
  return (
    <svg
      className="mission-target"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="19" stroke="white" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="12" stroke="white" strokeWidth="2.5" />
      <circle cx="24" cy="24" r="5" stroke="white" strokeWidth="2.5" />
    </svg>
  );
}

function Mission() {
  return (
    <main className="mission-page">

      {/* Mission Header */}
      <section className="mission-header">
        <TargetIcon />

        <h1>Our Mission</h1>

        <p>
          Guided by our vision, we shall deliver high quality, cost effective
          works on schedule
          <br className="desktop-break" />
          and enhance our clients satisfaction.
        </p>
      </section>

      {/* Mission Statement */}
      <section className="mission-content">

        <div className="mission-text">
          <h2>Mission Statement</h2>

          <blockquote>
            "Guided by our vision we shall deliver high quality, cost effective
            works on schedule and enhance our clients satisfaction through
            continuous improvement of our business practices in terms of
            safety, Quality services, delivery as well as environmental
            protection."
          </blockquote>

          <p>
            The goal of SN ENGINEERS is to provide quality craftsmanship and
            other related services to private and government industries.
            We emphasize professional service that meet client needs,
            minimal supervision requirements, and organized efficient
            production process.
          </p>
        </div>

        <div className="mission-image">
          <img
            src={missionBuliding}
            alt="Construction and engineering project"
          />
        </div>

      </section>

      {/* Operational Goals */}
      <section className="operational-section">

        <h2>Operational Goals</h2>

        <div className="goals-grid">
          {goals.map((goal, index) => (
            <div className="goal-card" key={index}>
              <span className="goal-check">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8.5 12 2.3 2.3 4.7-4.7" />
                </svg>
              </span>

              <p>{goal}</p>
            </div>
          ))}
        </div>

      </section>

    </main>
  );
}

export default Mission;

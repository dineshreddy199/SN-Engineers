
import React from "react";
import {
  Building2,
  Flame,
  HardHat,
  // ClipboardList,
  // Wrench,
  Landmark,
  CheckCircle2
} from "lucide-react";

import "../styles/Services.css";

// import pheImage from "../asserts/phe.jpg";
// import fireImage from "../asserts/fire-fighting.jpg";
// import turnkeyImage from "../asserts/turnkey.jpg";
// import projectImage from "../asserts/project-management.jpg";
// import maintenanceImage from "../asserts/maintenance.jpg";
// import premisesImage from "../asserts/premises.jpg";

import pheImage from "../asserts/Images/PlumbingHealthEngineering.jpg";
import fireImage from "../asserts/Images/FireFightingSystems.jpg";
import turnkeyImage from "../asserts/Images/TurnketContract.jpg";
// import projectImage from "../asserts/Images/Management.jpg";
// import maintenanceImage from "../asserts/Images/Maintenance.jpg";
import premisesImage from "../asserts/Images/PremisesWeServe.jpg";
const services = [
  {
    title: "Public Health Engineering (PHE)",
    description:
      "Comprehensive plumbing and water management solutions for all types of projects.",
    image: pheImage,
    icon: Building2,
    points: [
      "Water Distribution Systems",
      "Soil & Waste Water Systems",
      "Rainwater Harvesting Systems",
      "Sewage Treatment Plants",
      "Underground & Overhead Drainage"
    ]
  },
  {
    title: "Fire Fighting Systems",
    description:
      "Advanced fire protection and alarm installation services.",
    image: fireImage,
    icon: Flame,
    points: [
      "Fire Hydrant Systems",
      "Fire Sprinkler Systems",
      "Fire Fighting Pumps",
      "Fire Alarm Systems",
      "Fire Safety Compliance Checks"
    ]
  },
  {
    title: "Turnkey Contracts",
    description:
      "End-to-end project execution from concept to handover.",
    image: turnkeyImage,
    icon: HardHat,
    points: [
      "Complete Project Management",
      "Plumbing Coordination & Execution",
      "Quality Control & Testing",
      "Cost & Material Management",
      "Time-Based Approvals"
    ]
  },
  // {
  //   title: "Project Management",
  //   description:
  //     "Professional project management services focused on successful delivery.",
  //   image: projectImage,
  //   icon: ClipboardList,
  //   points: [
  //     "Site Supervision",
  //     "Procurement & Scheduling",
  //     "Manpower Management",
  //     "Task Coordination & Monitoring",
  //     "Trade Coordination & Reporting"
  //   ]
  // },
  // {
  //   title: "Maintenance Services",
  //   description:
  //     "Reliable maintenance and repair services for building infrastructure.",
  //   image: maintenanceImage,
  //   icon: Wrench,
  //   points: [
  //     "Annual Maintenance Contracts (AMC)",
  //     "Plumbing Maintenance",
  //     "Electrical & HVAC Services",
  //     "Emergency Repairs",
  //     "Preventive Inspection"
  //   ]
  // },
  {
    title: "Premises We Serve",
    description:
      "Professional MEP services for various building types.",
    image: premisesImage,
    icon: Landmark,
    points: [
      "Villa & Residential Buildings",
      "Hotels & Commercial Apartments",
      "Residential & Office Buildings",
      "Hospitals & Commercial Complexes",
      "Shopping Malls & Offices"
    ]
  }
];

const advantages = [
  {
    title: "Reduced Management Effort",
    description:
      "Streamline your entire project through a single integrated management solution."
  },
  {
    title: "Rewarded Certainty",
    description:
      "Reliable execution and dedicated technical support throughout the project."
  },
  {
    title: "Quality Assurance",
    description:
      "Ensuring consistent quality and excellence across every project delivered."
  }
];

const Services = () => {
  return (
    <main className="services-page">

      {/* Hero Banner */}
      <section className="services-hero">

        <div className="services-hero-content">
          <h1>Our Services</h1>

          <p>
            Specialized in Public Health Engineering and
            Fire Fighting systems with a turnkey approach
            to project delivery.
          </p>
        </div>

      </section>

      {/* Services Grid */}
      <section className="services-offerings">

        <div className="services-heading">
          <h2>What We Offer</h2>

          <p>
            With a wide range of capabilities, we provide
            end-to-end solutions across a diverse project
            portfolio, ensuring seamless delivery and
            unmatched results.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => {
            // const Icon = service.icon;

            return (
              <article
                className="service-card"
                key={index}
                style={{
                  backgroundImage: `linear-gradient(
                    180deg,
                    rgba(0,0,0,0.25) 0%,
                    rgba(0,0,0,0.82) 100%
                  ), url(${service.image})`
                }}
              >

                <div className="service-card-content">

                  <div className="service-title-row">
                    <h3>{service.title}</h3>
                  </div>

                  <p className="service-description">
                    {service.description}
                  </p>

                  <div className="service-card-divider" />

                  <ul>
                    {service.points.map((point, i) => (
                      <li key={i}>
                        <CheckCircle2 size={12} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                </div>

              </article>
            );
          })}

        </div>

      </section>

      {/* Advantages */}
      <section className="services-advantages">

        <h2>Our Turnkey Advantage</h2>

        <div className="advantages-grid">

          {advantages.map((item, index) => (
            <article className="advantage-card" key={index}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}

        </div>

      </section>

    </main>
  );
};

export default Services;

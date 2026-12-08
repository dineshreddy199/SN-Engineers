import React from "react";
import {
  Building2, Clock3, TrendingUp, Home, Hospital, Landmark,
  // Phone, Mail, MapPin
} from "lucide-react";
import "../styles/OngoingProjects.css";
import GHR_titania from"../asserts/New folder/GHR_titania.jpg";
import The_Vue_Residences from "../asserts/New folder/Th_ Vue_Residences.jpg";
import Dukes_Sai_Villas from "../asserts/New folder/Dukes_sai_Villas.jpg";
import GHR_Callisto from "../asserts/New folder/GHR_Callisto.jpg";
import Suchir_India from "../asserts/New folder/Suchir_India.jpg";
import Rainbow_Childrens from "../asserts/New folder/RainbowChildrensHospital.jpg";
import SLSL_Convention from "../asserts/New folder/SLSL_Convention.jpg";
import Primark_Inspira from "../asserts/New folder/Primark_Inspira.jpg";

const projects = [
  {
    name: "GHR TITANIA",
    location: "Hyderabad",
    value: "—",
    timeline: "—",
    progress: 75,
    status: "On Track",
    // image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    image: GHR_titania,
    icon: "home",
  },
  {
    name: "THE VUE RESIDENCY",
    location: "Hyderabad",
    value: "—",
    timeline: "—",
    progress: 45,
    status: "On Track",
    // image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    image: The_Vue_Residences,
    icon: "building",
  },
  {
    name: "DUKES SAI VILLAS",
    location: "Hyd-Gandipet",
    value: "₹1,86,00,000",
    timeline: "2021-2024",
    progress: 90,
    status: "Nearing Completion",
    // image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    image: Dukes_Sai_Villas,
    icon: "home",
  },
  {
    name: "GHR CALLISTO",
    location: "Hyd-Kollur",
    value: "₹3,86,00,000",
    timeline: "2024-2026",
    progress: 15,
    status: "Just Started",
    // image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
    image: GHR_Callisto,
    icon: "home",
  },
  {
    name: "SUCHIR INDIA PVT LTD",
    location: "Shamshabad",
    value: "₹1,36,00,000",
    timeline: "2024-2026",
    progress: null,
    status: "In Progress",
    // image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85",
    image: Suchir_India,
    icon: "building",
  },
  {
    name: "RAINBOW CHILDRENS MEDICARE",
    location: "Rajmundry",
    value: "₹1,56,00,000",
    timeline: "2024-2025",
    progress: null,
    status: "In Progress",
    // image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85",
    image: Rainbow_Childrens,
    icon: "hospital",
  },
  {
    name: "SLSL CONVENTION CENTER",
    location: "Hyderabad",
    value: "₹75,00,000",
    timeline: "2024-2025",
    progress: 35,
    status: "In Progress",
    // image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    image: SLSL_Convention,
    icon: "landmark",
  },
  {
    name: "PRIMARK INSPIRA",
    location: "Hyderabad",
    value: "₹98,69,000",
    timeline: "2024-2026",
    progress: 10,
    status: "Just Started",
    image: Primark_Inspira, 
    // image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    icon: "home",
  },
];

function ProjectIcon({ type }) {
  const common = { size: 21, strokeWidth: 2.2 };
  if (type === "hospital") return <Hospital {...common} />;
  if (type === "landmark") return <Landmark {...common} />;
  if (type === "building") return <Building2 {...common} />;
  return <Home {...common} />;
}

function ProjectCard({ project }) {
  return (
    <article className="op-project-card">
      <div className="op-project-image-wrap">
        <img src={project.image} alt={`${project.name} project`} className="op-project-image" />
        <span className="op-status">{project.status}</span>
      </div>

      <div className="op-project-content">
        <h3 className="op-project-title">
          <ProjectIcon type={project.icon} />
          <span>{project.name}</span>
        </h3>
        <p className="op-location">{project.location}</p>

        <div className="op-project-meta">
          <div>
            <span className="op-meta-label">Contract Value</span>
            <strong>{project.value}</strong>
          </div>
          <div>
            <span className="op-meta-label">Timeline</span>
            <strong>{project.timeline}</strong>
          </div>
        </div>

        {project.progress !== null && (
          <div className="op-progress">
            <div className="op-progress-label">
              <span>Completion</span>
              <strong>{project.progress}%</strong>
            </div>
            <div
              className="op-progress-track"
              role="progressbar"
              aria-valuenow={project.progress}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span style={{ width: `${project.progress}%` }} />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function OngoingProjects() {
  return (
    <main className="op-page">
      <section className="op-hero" id="top">
        <div className="op-hero-overlay" />
        <div className="op-hero-content">
          <Clock3 size={58} strokeWidth={2.2} />
          <h1>Ongoing Projects</h1>
          <p>
            Executing 8 major projects across Hyderabad and surrounding regions
            with a focus on quality and timely delivery.
          </p>
        </div>
      </section>

      <section className="op-stats" aria-label="Project statistics">
        <div className="op-stat op-stat-orange">
          <TrendingUp />
          <strong>8</strong>
          <span>Active Projects</span>
        </div>
        <div className="op-stat op-stat-blue">
          <Building2 />
          <strong>₹15 Cr+</strong>
          <span>Total Value</span>
        </div>
        <div className="op-stat op-stat-green">
          <strong>45%</strong>
          <span>Avg. Progress</span>
        </div>
        <div className="op-stat op-stat-purple">
          <strong>120+</strong>
          <span>Workforce Deployed</span>
        </div>
      </section>

      <section className="op-project-section" id="projects">
        <div className="op-section-heading">
          <h2>Active Projects List</h2>
        </div>
        <div className="op-project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.name} />
          ))}
        </div>
      </section>
{/*  */}
    </main>
  );
}

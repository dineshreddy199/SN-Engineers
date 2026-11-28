import React from "react";
import {
  Building2, Clock3, TrendingUp, Home, Hospital, Landmark,
  // Phone, Mail, MapPin
} from "lucide-react";
import "../styles/OngoingProjects.css";

const projects = [
  {
    name: "GHR TITANIA",
    location: "Hyderabad",
    value: "—",
    timeline: "—",
    progress: 75,
    status: "On Track",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    icon: "home",
  },
  {
    name: "THE VUE RESIDENCY",
    location: "Hyderabad",
    value: "—",
    timeline: "—",
    progress: 45,
    status: "On Track",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    icon: "building",
  },
  {
    name: "DUKES SAI VILLAS",
    location: "Hyd-Gandipet",
    value: "₹1,86,00,000",
    timeline: "2021-2024",
    progress: 90,
    status: "Nearing Completion",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    icon: "home",
  },
  {
    name: "GHR CALLISTO",
    location: "Hyd-Kollur",
    value: "₹3,86,00,000",
    timeline: "2024-2026",
    progress: 15,
    status: "Just Started",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85",
    icon: "home",
  },
  {
    name: "SUCHIR INDIA PVT LTD",
    location: "Shamshabad",
    value: "₹1,36,00,000",
    timeline: "2024-2026",
    progress: null,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=85",
    icon: "building",
  },
  {
    name: "RAINBOW CHILDRENS MEDICARE",
    location: "Rajmundry",
    value: "₹1,56,00,000",
    timeline: "2024-2025",
    progress: null,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85",
    icon: "hospital",
  },
  {
    name: "SLSL CONVENTION CENTER",
    location: "Hyderabad",
    value: "₹75,00,000",
    timeline: "2024-2025",
    progress: 35,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    icon: "landmark",
  },
  {
    name: "PRIMARK INSPIRA",
    location: "Hyderabad",
    value: "₹98,69,000",
    timeline: "2024-2026",
    progress: 10,
    status: "Just Started",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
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

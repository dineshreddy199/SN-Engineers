import React from "react";
import {
  Building2, ShieldCheck, Star, Users, Landmark, 
  MapPin, CalendarDays, ExternalLink, CheckCircle2, 
  Handshake, 
} from "lucide-react";
// import "../styles/ClientsPage.css";
import "../styles/ClientsPage.css";

/* */
import LancoHills from "../asserts/projects/Lanco Hills_Hyderabad.jpg";
import mantriCelestia from "../asserts/projects/Mantri Celestia_Hyderabad.jpg";
import indianBulls from "../asserts/projects/Indian Bulls_Hyderabad.jpg";
// import amarRaja from "../asserts/projects/AmarRajaIndustrial_Hyderabad.jpg"
// import ibisHotel from "../asserts/projects/IBIS Hotel_Hyderabad.jpg"
import babukhanLakeFront from "../asserts/projects/Babukhan Lake Front - Hyderabad.jpg"
// import babukhanSolitaire from "../asserts/projects/Babukhan Solitaire - Hyderabad.jpg"
import brigade from "../asserts/projects/Brigade - Hyderabad.jpg"
import jayabheriOrange from "../asserts/projects/Jayabheri Orange Tower - Hyderabad.jpg"
// import amarRajaGirlsHostel from "../asserts/projects/Amar Raja Girls Hostel - Tirupathi.jpg"
// import kerry from "../asserts/projects/Kerry - Bangalore.jpg"
import iitCollege from "../asserts/projects/IIT College - Tirupathi.jpg"
import bitsPilani from "../asserts/projects/BITS Pilani Campus - Hyderabad.jpg"
// import myHomeTwitza from "../asserts/projects/My Home Twitza - Hyderabad.jpg"
import amarRajaGuru from "../asserts/projects/Amar Raja Guru Trinity - Tirupathi.jpg"
import sunshineHospital from "../asserts/projects/SUNSHINE HOSPITAL - Hyderabad.jpg"
import myHomeBhooja from "../asserts/projects/My Home Bhooja - Hyderabad.jpg"
// import myHomeHyma from "../asserts/projects/My Home Hyma - Hyderabad.jpg"
import gowraFountainhead from "../asserts/projects/Gowra Fountainhead - Hyderabad.jpg"
import amarRajaInfra from "../asserts/projects/Amar Raja Infra Pvt Ltd - Tirupathi.jpg"
// import amarRajaInfra from "../asserts/projects/"
import amarRajaGrowth from "../asserts/projects/Amar Raja Growth Corridor - Chittoor.jpg"
import yashodaHospital from "../asserts/projects/Yashoda Hospital - Hitec City.jpg"
import rainbowHospital from "../asserts/projects/Rainbow Hospital - Himayat Nagar.jpg"


const stats = [
  { value: "200+", label: "Trusted Clients", Icon: Building2, tone: "purple" },
  { value: "150+", label: "Repeat Clients", Icon: ShieldCheck, tone: "blue" },
  { value: "98%", label: "Satisfaction Rate", Icon: Star, tone: "green" },
  { value: "15+", label: "Years Partnership", Icon: Users, tone: "orange" },
];

const clientGroups = [
  {
    title: "Government & Public Sector",
    Icon: Landmark,
    tone: "blue",
    clients: [
      "IIT College, Tirupati",
      "BHEL Campus, Hyderabad",
      "Manipal Corporation",
      "Smart City Projects",
      "Government Infrastructure Works",
    ],
  },
  {
    title: "Private Sector & Real Estate",
    Icon: Building2,
    tone: "green",
    clients: [
      "Jayabheri Group",
      "Lanco Hills",
      "Brigade Group",
      "Babukhan Solitaire",
      "Gamut Infrastructure",
      "Mantri Celestia",
      "Indiabulls Real Estate",
      "BITS Pilani",
      "My Home Twitza",
      "My Home Bhooja",
      "Rainbow Hospitals",
      "Yashoda Hospitals",
      "Sunshine Hospitals",
      "Suchir India",
      "Dukes Projects",
      "Gowra Ventures",
      "Babukhan Lake Front",
    ],
  },
  {
    title: "Industrial & Manufacturing",
    Icon: Star,
    tone: "orange",
    clients: [
      "Amar Raja Group",
      "Amar Raja Growth Corridor",
      "Amara Raja Batteries",
      "Tata Projects",
      "Industrial Parks",
      "Factory Complexes",
    ],
  },
];

const testimonials = [
  {
    quote:
      "SN ENGINEERS delivered exceptional quality on our project. Their attention to detail and commitment to timelines were commendable. A highly recommended MEP partner for large infrastructure projects.",
    author: "My Home Group",
    role: "Residential & commercial infrastructure",
  },
  {
    quote:
      "Professional team with excellent project management capabilities. The quality of workmanship is remarkable and coordination with the project team was consistently smooth.",
    author: "Amar Raja Group",
    role: "Industrial Complex",
  },
  {
    quote:
      "We have worked with SN ENGINEERS on multiple projects. Their technical expertise and ability to handle complex installations made them our preferred partner.",
    author: "Rainbow Hospitals",
    role: "Healthcare infrastructure",
  },
];

const portfolio = [
  {
    name: "Amara Raja Group",
    sector: "Industrial & Manufacturing",
    years: "2018–2023",
    location: "Tirupati, AP",
    description:
      "A long-term industrial engineering partnership supporting production facilities, infrastructure, utilities and MEP requirements.",
    tags: ["Industrial Facility", "HVAC Works", "Electrical Services", "Infrastructure", "5 Projects Delivered"],
    image: amarRajaGrowth,
  },
  {
    name: "My Home Constructions",
    sector: "Real Estate & Construction",
    years: "2015–2023",
    location: "Hyderabad, TS",
    description:
      "Residential and commercial development support with coordinated MEP services and project execution.",
    tags: ["My Home Twitza", "My Home Bhooja", "My Home Hyma", "MEP Services"],
    image: myHomeBhooja,
  },
  {
    name: "Lanco Group",
    sector: "Commercial & Infrastructure",
    years: "2010–2020",
    location: "Hyderabad, TS",
    description:
      "Engineering and building-services support for large-scale developments and infrastructure projects.",
    tags: ["Lanco Hills", "High-rise Buildings", "Integrated Services", "Projects Delivered"],
    image: LancoHills,
  },
  {
    name: "Yashoda Hospitals",
    sector: "Healthcare",
    years: "2021–2023",
    location: "Hyderabad, TS",
    description:
      "MEP coordination and building-services work for healthcare facilities and specialist environments.",
    tags: ["Healthcare Facility", "Medical Gas Systems", "Fire Safety Systems", "Projects Delivered"],
    image: yashodaHospital,
  },
  {
    name: "Rainbow Hospitals",
    sector: "Healthcare",
    years: "2020–2023",
    location: "Hyderabad, TS",
    description:
      "Hospital infrastructure and building-services delivery with attention to operational requirements.",
    tags: ["Hospital Project", "Specialist Systems", "Ongoing Operations", "Projects Delivered"],
    image:rainbowHospital,
  },
  {
    name: "BITS Pilani",
    sector: "Education",
    years: "2017–2021",
    location: "Hyderabad, TS",
    description:
      "Campus infrastructure and engineering services supporting institutional buildings and facilities.",
    tags: ["Campus Facilities", "Hostel Blocks", "Academic Buildings", "Projects Delivered"],
    image: bitsPilani,
  },
  {
    name: "IIT Tirupati",
    sector: "Education",
    years: "2017–2021",
    location: "Tirupati, AP",
    description:
      "Institutional campus project support with coordinated building-services and infrastructure works.",
    tags: ["Academic Campus", "Laboratory Complexes", "Infrastructure Works", "Projects Delivered"],
    image: iitCollege,
  },
  {
    name: "Brigade Group",
    sector: "Real Estate",
    years: "2014–2016",
    location: "Hyderabad, TS",
    description:
      "Building-services execution and project coordination for premium residential developments.",
    tags: ["Residential Complex", "High-rise Buildings", "Quality Coordination", "Projects Delivered"],
    image: brigade,
  },
  {
    name: "Mantri Developers",
    sector: "Real Estate",
    years: "2010–2012",
    location: "Hyderabad, TS",
    description:
      "MEP-related project execution and coordination for residential development projects.",
    tags: ["Mantri Celestia", "High-rise Towers", "Luxury Living", "Projects Delivered"],
    image: mantriCelestia,
  },
  {
    name: "Indiabulls Real Estate",
    sector: "Real Estate",
    years: "2011–2012",
    location: "Hyderabad, TS",
    description:
      "Building-services support for real-estate developments and associated infrastructure.",
    tags: ["Residential Project", "Commercial Development", "Project Coordination", "Projects Delivered"],
    image: indianBulls,
  },
  {
    name: "Gowra Ventures",
    sector: "Real Estate",
    years: "2019–2021",
    location: "Hyderabad, TS",
    description:
      "Engineering support for residential and mixed-use developments with a focus on quality delivery.",
    tags: ["Residential Project", "Commercial Complex", "Modern Architecture", "Projects Delivered"],
    image: gowraFountainhead,
  },
  {
    name: "Suchir India",
    sector: "Commercial",
    years: "2018–2022",
    location: "Hyderabad, TS",
    description:
      "Commercial project support with coordinated engineering services and building infrastructure.",
    tags: ["Commercial Project", "Office Facilities", "Engineering Works", "Projects Delivered"],
    image: amarRajaInfra,
  },
  {
    name: "Sunshine Hospitals",
    sector: "Healthcare",
    years: "2019–2021",
    location: "Hyderabad, TS",
    description:
      "Healthcare building-services work supporting reliable and efficient hospital operations.",
    tags: ["Healthcare Facility", "Medical Care Centre", "MEP Coordination", "Projects Delivered"],
    image: sunshineHospital,
  },
  {
    name: "Dukes Projects",
    sector: "Commercial",
    years: "2021–2023",
    location: "Hyderabad, TS",
    description:
      "Engineering and construction coordination for commercial and institutional projects.",
    tags: ["Civil Works", "Contract Coordination", "MEP Planning", "Projects Delivered"],
    image: amarRajaGuru,
  },
  {
    name: "SLS Group",
    sector: "Commercial",
    years: "2020–2023",    location: "Hyderabad, TS",
    description:
      "Building and infrastructure services delivered through coordinated project execution.",
    tags: ["Commercial Estate", "Project Support", "Large-scale Systems", "Projects Delivered"],
    image: jayabheriOrange,
  },
  {
    name: "Primark Projects",
    sector: "Commercial",
    years: "2020–2023",
    location: "Hyderabad, TS",
    description:
      "Project and building-services support for commercial and industrial facilities.",
    tags: ["Industrial Projects", "Facility Systems", "Turnkey Coordination", "Projects Delivered"],
    image: babukhanLakeFront,
  },
];

const reasons = [
  {
    Icon: ShieldCheck,
    title: "Proven Track Record",
    text: "A consistent record of delivering projects with a focus on quality, safety and reliability.",
  },
  {
    Icon: CheckCircle2,
    title: "Technical Expertise",
    text: "Experienced engineering teams and coordinated MEP project execution.",
  },
  {
    Icon: Handshake,
    title: "Turnkey Solutions",
    text: "Integrated project support from planning and coordination through execution.",
  },
];


function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="clients-section-title">
      {eyebrow && <span className="clients-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export default function ClientsPage() {
  return (
    <main className="sn-clients-page" id="clients">

      {/* Purple clients hero */}
      <section className="clients-hero" id="top">
        <Users size={30} strokeWidth={1.8} />
        <h1>Our Clients</h1>
        <p>Trusted by leading organizations across government, private, and industrial sectors.</p>
      </section>

      {/* Client metrics */}
      <section className="clients-stats" aria-label="Client statistics">
        {stats.map(({ value, label, Icon, tone }) => (
          <div className="clients-stat" key={label}>
            <span className={`clients-stat-icon ${tone}`}><Icon size={19} /></span>
            <strong>{value}</strong>
            <small>{label}</small>
          </div>
        ))}
      </section>

      {/* Client categories */}
      <section className="clients-groups-section">
        <SectionTitle title="Our Renowned Clients" />
        <div className="clients-groups">
          {clientGroups.map(({ title, Icon, tone, clients }) => (
            <div className="clients-group" key={title}>
              <h3 className={`group-heading ${tone}`}><Icon size={17} />{title}</h3>
              <div className="client-chip-list">
                {clients.map((client) => <span className="client-chip" key={client}>{client}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="clients-testimonials">
        <SectionTitle title="Client Testimonials" />
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.author}>
              <div className="testimonial-stars" aria-label="5 stars">★★★★★</div>
              <p>“{item.quote}”</p>
              <div className="testimonial-author">
                <strong>{item.author}</strong>
                <small>{item.role}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Detailed client portfolio */}
      <section className="client-portfolio-section">
        <SectionTitle
          eyebrow="OUR PARTNERSHIPS"
          title="Detailed Client Portfolio"
          description="A deeper look into our partnerships with leading organizations, highlighting our expertise, services and long-standing relationships."
        />
        <div className="client-portfolio-list">
          {portfolio.map((client) => (
            <article className="portfolio-card" key={client.name}>
              <div className="portfolio-image">
                <img
                  src={client.image}
                  alt={`${client.name} project`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.parentElement.classList.add("image-placeholder");
                  }}
                />
                <Building2 className="portfolio-placeholder-icon" size={34} />
              </div>
              <div className="portfolio-content">
                <div className="portfolio-topline">
                  <div>
                    <h3>{client.name}</h3>
                    <span className="portfolio-sector">{client.sector}</span>
                  </div>
                  <div className="portfolio-meta">
                    <span><CalendarDays size={12} /> {client.years}</span>
                    <span><MapPin size={12} /> {client.location}</span>
                  </div>
                </div>
                <p className="portfolio-description">{client.description}</p>
                <div className="portfolio-project-label"><CheckCircle2 size={13} /> KEY PROJECTS & DETAILS</div>
                <div className="portfolio-tags">
                  {client.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="portfolio-bottom">
                  <span className="portfolio-relationship"><span /> Client Partner</span>
                  <a href="#contact">View Website <ExternalLink size={12} /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="clients-reasons">
        <SectionTitle title="Why Clients Choose Us" />
        <div className="reasons-grid">
          {reasons.map(({ Icon, title, text }) => (
            <article className="reason-card" key={title}>
              <span><Icon size={21} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

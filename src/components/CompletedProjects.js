
import React from "react";
import {
  MapPin,
  CheckCircle2,
  Building2,
  GraduationCap,
  Hospital,
  Factory,
  Landmark,
  // Menu
} from "lucide-react";

import "../styles/CompletedProjects.css";
/* Images of Every Project */
    import LancoHills from "../asserts/projects/Lanco Hills_Hyderabad.jpg";
    import mantriCelestia from "../asserts/projects/Mantri Celestia_Hyderabad.jpg";
    import indianBulls from "../asserts/projects/Indian Bulls_Hyderabad.jpg";
    import amarRaja from "../asserts/projects/AmarRajaIndustrial_Hyderabad.jpg"
    import ibisHotel from "../asserts/projects/IBIS Hotel_Hyderabad.jpg"
    import babukhanLakeFront from "../asserts/projects/Babukhan Lake Front - Hyderabad.jpg"
    import babukhanSolitaire from "../asserts/projects/Babukhan Solitaire - Hyderabad.jpg"
    import brigade from "../asserts/projects/Brigade - Hyderabad.jpg"
    import jayabheriOrange from "../asserts/projects/Jayabheri Orange Tower - Hyderabad.jpg"
    import amarRajaGirlsHostel from "../asserts/projects/Amar Raja Girls Hostel - Tirupathi.jpg"
    import kerry from "../asserts/projects/Kerry - Bangalore.jpg"
    import iitCollege from "../asserts/projects/IIT College - Tirupathi.jpg"
    import bitsPilani from "../asserts/projects/BITS Pilani Campus - Hyderabad.jpg"
    import myHomeTwitza from "../asserts/projects/My Home Twitza - Hyderabad.jpg"
    import amarRajaGuru from "../asserts/projects/Amar Raja Guru Trinity - Tirupathi.jpg"
    import sunshineHospital from "../asserts/projects/SUNSHINE HOSPITAL - Hyderabad.jpg"
    import myHomeBhooja from "../asserts/projects/My Home Bhooja - Hyderabad.jpg"
    import myHomeHyma from "../asserts/projects/My Home Hyma - Hyderabad.jpg"
    import gowraFountainhead from "../asserts/projects/Gowra Fountainhead - Hyderabad.jpg"
    import amarRajaInfra from "../asserts/projects/Amar Raja Infra Pvt Ltd - Tirupathi.jpg"
    // import amarRajaInfra from "../asserts/projects/"
    import amarRajaGrowth from "../asserts/projects/Amar Raja Growth Corridor - Chittoor.jpg"
    import yashodaHospital from "../asserts/projects/Yashoda Hospital - Hitec City.jpg"
    import rainbowHospital from "../asserts/projects/Rainbow Hospital - Himayat Nagar.jpg"

// import visionImage from "../asserts/Images/Vision.jpg";


const projects = [
  {
    year: "2010-2011",
    name: "Lanco Hills",
    location: "Hyderabad",
    value: "₹18,00,000",
    type: "Residential",
    image:LancoHills,
  },
  {
    year: "2010-2011",
    name: "Mantri Celestia",
    location: "Hyderabad",
    value: "₹70,00,000",
    type: "Residential",
    image: mantriCelestia,
  },
  {
    year: "2011-2012",
    name: "Indian Bulls",
    location: "Hyderabad",
    value: "₹25,00,000",
    type: "Residential",
    image: indianBulls
  },
  {
    year: "2012-2015",
    name: "Amar Raja",
    location: "Hyderabad",
    value: "₹5,50,00,000",
    type: "Industrial",
    image: amarRaja
  },
  {
    year: "2015-2016",
    name: "IBIS Hotel",
    location: "Hyderabad",
    value: "₹95,50,000",
    type: "Hospitality",
    image: ibisHotel
  },
  {
    year: "2012-2013",
    name: "Babukhan Lake Front",
    location: "Hyderabad",
    value: "₹33,50,000",
    type: "Residential",
    image: babukhanLakeFront
  },
  {
    year: "2012-2014",
    name: "Babukhan Solitaire",
    location: "Hyderabad",
    value: "₹41,00,000",
    type: "Residential",
    image: babukhanSolitaire
  },
  {
    year: "2014-2016",
    name: "Brigade",
    location: "Hyderabad",
    value: "₹17,00,000",
    type: "Residential",
    image: brigade
  },
  {
    year: "2015-2017",
    name: "Jayabheri Orange Tower",
    location: "Hyderabad",
    value: "₹19,00,000",
    type: "Commercial",
    image: jayabheriOrange
  },
  {
    year: "2017-2018",
    name: "Amar Raja Girls Hostel",
    location: "Tirupathi",
    value: "₹15,00,000",
    type: "Educational",
    image: amarRajaGirlsHostel
  },
  {
    year: "2018-2019",
    name: "Kerry",
    location: "Bangalore",
    value: "₹13,00,000",
    type: "Residential",
    image: kerry
  },
  {
    year: "2017-2019",
    name: "IIT College",
    location: "Tirupathi",
    value: "₹29,00,000",
    type: "Educational",
    image: iitCollege
  },
  {
    year: "2017-2020",
    name: "BITS Pilani Campus",
    location: "Hyderabad",
    value: "₹1,52,00,000",
    type: "Educational",
    image: bitsPilani
  },
  {
    year: "2019-2020",
    name: "My Home Twitza",
    location: "Hyderabad",
    value: "₹1,35,00,000",
    type: "Residential",
    image: myHomeTwitza
  },
  {
    year: "2018-2020",
    name: "Amar Raja Guru Trinity",
    location: "Tirupathi",
    value: "₹19,50,000",
    type: "Educational",
    image: amarRajaGuru
  },
  {
    year: "2019-2021",
    name: "SUNSHINE HOSPITAL",
    location: "Hyderabad",
    value: "₹1,32,00,000",
    type: "Healthcare",
    image: sunshineHospital
  },
  {
    year: "2018-2021",
    name: "My Home Bhooja",
    location: "Hyderabad",
    value: "₹2,35,00,000",
    type: "Residential",
    image: myHomeBhooja
  },
  {
    year: "2021-2021",
    name: "My Home Hyma",
    location: "Hyderabad",
    value: "₹1,59,00,000",
    type: "Residential",
    image: myHomeHyma
  },
  {
    year: "2019-2021",
    name: "Gowra Fountainhead",
    location: "Hyderabad",
    value: "₹18,00,000",
    type: "Residential",
    image: gowraFountainhead
  },
  {
    year: "2016-2021",
    name: "Amar Raja Infra Pvt Ltd",
    location: "Tirupathi",
    value: "₹2,45,80,000",
    type: "Industrial",
    image: amarRajaInfra
  },
  {
    year: "2018-2022",
    name: "Amar Raja Growth Corridor",
    location: "Chittoor",
    value: "₹4,45,80,000",
    type: "Infrastructure",
    image: amarRajaGrowth
  },
  {
    year: "2021-2023",
    name: "Yashoda Hospital",
    location: "Hitec City",
    value: "₹3,53,25,000",
    type: "Healthcare",
    image: yashodaHospital
  },
  {
    year: "2023-2023",
    name: "Rainbow Hospital",
    location: "Himayat Nagar",
    value: "₹1,28,18,000",
    type: "Healthcare",
    image: rainbowHospital
  }
];

const stats = [
  {
    value: "500+",
    label: "Total Completed"
  },
  {
    value: "₹1500+ Cr",
    label: "Total Value"
  },
  {
    value: "98%",
    label: "Client Satisfaction"
  },
  {
    value: "95%",
    label: "On-Time Delivery"
  }
];

const categories = [
  {
    name: "Residential",
    icon: Building2,
    color: "#2865e9"
  },
  {
    name: "Commercial",
    icon: Landmark,
    color: "#20a65a"
  },
  {
    name: "Industrial",
    icon: Factory,
    color: "#f18a32"
  },
  {
    name: "Educational",
    icon: GraduationCap,
    color: "#943fdf"
  },
  {
    name: "Healthcare",
    icon: Hospital,
    color: "#e74762"
  }
];


const CompletedProjects = () => {
  return (
    <main className="completed-projects-page">

      {/* Project Introduction */}
      <section className="cp-intro" id="completed-projects">
        <h1>Major Completed Projects</h1>

        <p>
          A showcase of our commitment to excellence,
          delivered on time and within budget.
        </p>
      </section>

      {/* Statistics */}
      <section className="cp-statistics">
        {stats.map((stat, index) => (
          <div className="cp-stat-card" key={index}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Projects */}
      <section className="cp-project-section">

        <div className="cp-section-heading">
          <h2>All Completed Projects</h2>
          <span />
        </div>

        <div className="cp-project-grid">

          {projects.map((project, index) => (
            <article className="cp-project-card" key={index}>

              <div className="cp-project-image">
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <span className="cp-project-year">
                  {project.year}
                </span>
              </div>

              <div className="cp-project-details">

                <h3>{project.name}</h3>

                <p className="cp-location">
                  <MapPin size={12} />
                  {project.location}
                </p>

                <div className="cp-project-meta">
                  <div>
                    <span>Project Value</span>
                    <strong>{project.value}</strong>
                  </div>

                  <div>
                    <span>Type</span>
                    <strong>{project.type}</strong>
                  </div>
                </div>

                <div className="cp-project-status">
                  <CheckCircle2 size={14} />
                  Successfully Completed
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* Project Categories */}
      <section className="cp-categories">

        <h2>Projects by Category</h2>

        <div className="cp-category-grid">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                className="cp-category-item"
                key={category.name}
                style={{ "--category-color": category.color }}
              >
                <Icon size={25} />
                <span>{category.name}</span>
              </div>
            );
          })}

        </div>
      </section>
    </main>
  );
};

export default CompletedProjects;

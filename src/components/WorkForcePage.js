import React from "react";
import "../styles/WorkForcePage.css";

const workforceStats = [
  {
    icon: "🦺",
    number: "17",
    title: "Technical Leads",
    subtitle: "(Eng + Sup + Foreman)",
  },
  {
    icon: "🔧",
    number: "49",
    title: "Skilled Technicians",
    subtitle: "(Plumbers + Welders + Fitters)",
  },
  {
    icon: "👥",
    number: "55",
    title: "Support Staff",
    subtitle: "(Helpers)",
  },
  {
    icon: "🛡",
    number: "2",
    title: "Safety Officers",
    subtitle: "",
  },
];

const pheTeam = [
  {
    icon: "👥",
    title: "Engineers",
    count: 8,
  },
  {
    icon: "🛡",
    title: "Safety",
    count: 2,
  },
  {
    icon: "🦺",
    title: "Supervisors",
    count: 6,
  },
  {
    icon: "🔧",
    title: "Plumbers",
    count: 35,
  },
  {
    icon: "👥",
    title: "Helpers",
    count: 40,
  },
];

const fireTeam = [
  {
    icon: "🔨",
    title: "Welders",
    count: 10,
  },
  {
    icon: "🔧",
    title: "Fitters",
    count: 4,
  },
  {
    icon: "👥",
    title: "Helpers",
    count: 15,
  },
  {
    icon: "🦺",
    title: "Foreman",
    count: 3,
  },
];


function WorkForcePage() {
  return (
    <div className="page">

      <main>

        {/* HERO */}
        <section className="workforce-hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <h1>Our Work Force</h1>

            <p>
              A dedicated team of 123+ skilled professionals delivering
              excellence in
              <br />
              Plumbing and Fire Fighting systems.
            </p>
          </div>
        </section>

        {/* TEAM COMPOSITION */}
        <section className="team-section">
          <div className="section-heading">
            <h2>Team Composition</h2>

            <p>
              Our workforce is divided into specialized teams to ensure
              focused expertise and efficient project execution.
            </p>
          </div>

          <div className="team-grid">

            {/* PHE TEAM */}
            <div className="team-card">

              <div className="team-card-header">
                <div>
                  <h3>PHE Team</h3>
                  <p>Public Health Engineering Specialists</p>
                </div>

                <div className="member-total">
                  <strong>91</strong>
                  <span>MEMBERS</span>
                </div>
              </div>

              <div className="team-members">
                {pheTeam.map((member) => (
                  <div className="team-member" key={member.title}>

                    <div className="member-icon">
                      {member.icon}
                    </div>

                    <span className="member-name">
                      {member.title}
                    </span>

                    <span className="member-count">
                      {member.count}
                    </span>

                  </div>
                ))}
              </div>
            </div>

            {/* FIRE FIGHTING TEAM */}
            <div className="team-card">

              <div className="team-card-header">
                <div>
                  <h3>Fire Fighting Team</h3>
                  <p>Fire Safety System Installation Experts</p>
                </div>

                <div className="member-total">
                  <strong>32</strong>
                  <span>MEMBERS</span>
                </div>
              </div>

              <div className="team-members">
                {fireTeam.map((member) => (
                  <div className="team-member" key={member.title}>

                    <div className="member-icon">
                      {member.icon}
                    </div>

                    <span className="member-name">
                      {member.title}
                    </span>

                    <span className="member-count">
                      {member.count}
                    </span>

                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* WORKFORCE STATISTICS */}
        <section className="statistics-section">

          <div className="statistics-grid">
            {workforceStats.map((stat) => (
              <div className="stat-card" key={stat.title}>

                <div className="stat-icon">
                  {stat.icon}
                </div>

                <div className="stat-number">
                  {stat.number}
                </div>

                <div className="stat-title">
                  {stat.title}
                </div>

                {stat.subtitle && (
                  <div className="stat-subtitle">
                    {stat.subtitle}
                  </div>
                )}

              </div>
            ))}
          </div>

        </section>

      </main>

    </div>
  );
}

export default WorkForcePage;
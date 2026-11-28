
import React from "react";
import {
  Drill,
  Wrench,
  Cog,
  ShieldCheck,
  // Award,
  Settings
} from "lucide-react";

import "../styles/Equipment.css";

const equipmentList = [
  ["Drill Machines", "21 NOS", "machine"],
  ['4" Cutting Machines', "30 NOS", "machine"],
  ["Electric Grinders", "30 NOS", "machine"],
  ["Concrete Breaking Machine", "04 NOS", "machine"],
  ["Hydraulic Testing Pumps", "01 NOS", "machine"],
  ["Pipe Joint Cutting Tools & Accessories", "01 SET", "tool"],
  ["Pipe Wrenches & Tongs with Chains", "10 SET", "tool"],
  ["Hand Threading RATCH", "10 NOS", "tool"],
  ['Pipe Threading Die Set 1/2" to 2"', "01 NOS", "tool"],
  ['Pipe Threading Die Set 1/2" to 3"', "01 NOS", "tool"],
  ['Pipe Threading Die Set 1/2" to 4"', "04 NOS", "tool"],
  ["Welding Machines", "04 NOS", "tool"],
  ["Gas Cutting Machines", "02 NOS", "tool"],
  ["Pipe Cutting Machines", "02 NOS", "tool"],
  ["Auto Pipe", "02 NOS", "tool"],
  ["Cable", "1,000 MTR", "tool"],
  ["Harness", "100 NOS", "tool"],
  ["Chisel", "150 NOS", "tool"],
  ["Tool Set (Drill Bit 40 mm)", "02 NOS", "tool"],
  ["HDPE Welding Machine (Butt Type)", "04 NOS", "tool"],
];

const features = [
  {
    icon: Cog,
    title: "Regular Maintenance",
    description:
      "All equipment undergoes scheduled checks to ensure reliability and efficiency on site."
  },
  {
    icon: Settings,
    title: "Quality Tools",
    description:
      "We maintain high-quality tools to guarantee precision and excellence."
  },
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "All machinery is operated safely with complete protective equipment."
  }
];

const Equipment = () => {
  return (
    <main className="equipment-page">

      {/* Hero Banner */}
      <section className="equipment-hero">
        <div className="equipment-hero-content">
          <h1>Our Machinery & Equipment</h1>
          <p>
            A comprehensive inventory of high-quality tools
            and machinery to support a wide range of
            construction and engineering activities.
          </p>
        </div>
      </section>

      {/* Equipment Inventory */}
      <section className="equipment-inventory">

        <div className="equipment-heading">
          <h2>Equipment Inventory</h2>
          <p>
            We maintain a robust stock of essential tools
            and specialized machinery to ensure
            uninterrupted project execution.
          </p>
        </div>

        <div className="equipment-table-wrapper">
          <table className="equipment-table">

            <thead>
              <tr>
                <th>S.No.</th>
                <th>Particulars</th>
                <th>Units</th>
              </tr>
            </thead>

            <tbody>
              {equipmentList.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>

                  <td>
                    <span className="equipment-row-icon">
                      {item[2] === "machine" ? (
                        <Drill size={13} />
                      ) : (
                        <Wrench size={13} />
                      )}
                    </span>
                    {item[0]}
                  </td>

                  <td>{item[1]}</td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </section>

      {/* Equipment Features */}
      <section className="equipment-features">

        <div className="equipment-feature-container">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article className="equipment-feature-card" key={index}>
                <div className="equipment-feature-icon">
                  <Icon size={19} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            );
          })}

        </div>

      </section>

    </main>
  );
};

export default Equipment;

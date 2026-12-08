import "../styles/Overview.css";
import hero from "../asserts/Images/OverView.jpg";
import md from "../asserts/NTR_profilePic.jpg";
// import hero fromAndhra "../assets/Images/OverView.jpg";
import { FaBullseye, FaAward, FaShieldAlt } from "react-icons/fa";

export default function Overview() {
  return (
    <>
      {/* Hero */}
      <section
        className="hero"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>Building Trust Since 2010</h1>

          <p>
            SN ENGINEERS is a Hyderabad based company that specializes in Plumbing
            and Firefighting services, committed to delivering excellence and exceeding client expectations.
          </p>

          <div className="stats">
            <div>
              <h2>50+</h2>
              <span>Completed Projects</span>
            </div>

            <div>
              <h2>15+</h2>
              <span>Years Experience</span>
            </div>

            <div>
              <h2>200+</h2>
              <span>Skilled Workforce</span>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}

      <section className="who">

        <h2>Who We Are</h2>

        <p>
          From the very beginning, we adopted a unique approach towards our clients, catering to their specific needs and delivering upon their expectations. Behind the name of SN ENGINEERS stands an experienced and professional team that works together to deliver and maintain the highest standards of Plumbing and Firefighting services.

         <br/><br/>
         Our highly qualified and technically competent managers, engineers, and technicians allow us to capture a sizable share of the market. We are currently executing many projects in different premises of commercial, residential, hospital, and industrial type
        </p>

        <div className="cards">

          <div className="card">
            <FaBullseye className="icon" />
            <h3>Our Philosophy</h3>
            <p>Client satisfaction is the foundation of our success.</p>
          </div>

          <div className="card">
            <FaAward className="icon green" />
            <h3>Quality Focus</h3>
            <p>Delivering high-quality workmanship and materials.</p>
          </div>

          <div className="card">
            <FaShieldAlt className="icon orange" />
            <h3>Safety First</h3>
            <p>Zero accidents through strict safety practices.</p>
          </div>

        </div>

      </section>

      {/* MD Message */}

      <section className="md">

        <img src={md} alt="Managing Director" />

        <div>

          <small>Managing Director</small>

          <h2>Mr. Sanjay Kumar</h2>

          <h4>Chief Executive Officer</h4>

          <p>
              After graduation, Mr. Sanjay joined a well-reputed organization rendering a variety of
               services to different clients like Hotels, Malls, Hospitals, Academic and Hostel Blocks, and
                High Raised Residential Towers. Under his leadership, the group has built up a high-performance
                 team of experienced, talented,
               and adaptable personnel ready to work on turnkey projects at short notice anywhere in India.
          </p>

        </div>

      </section>

      {/* Bottom */}

      <section className="bottom">

        <div>

          <h3>Quality Policy Statement</h3>
          <div className="QualityPolicyStatement">

          <ul>
            <li>Highest standards of quality.</li>
            <li>Continuous improvement.</li>
            <li>Professional execution.</li>
            <li>Customer satisfaction.</li>
          </ul>
          </div>

        </div>

        <div>

          <h3>Safety Commitment</h3>

          <div className="safety">

            <ul>
              <li>Safety Policy</li>
              <li>PPE Compliance</li>
              <li>Risk Assessment</li>
              <li>Emergency Procedures</li>
            </ul>

            <ul>
              <li>Safety Meetings</li>
              <li>Tool Box Talks</li>
              <li>Incident Reporting</li>
              <li>Training Programs</li>
            </ul>

          </div>

        </div>

      </section>
    </>
  );
}
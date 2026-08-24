import { FaGraduationCap, FaAward, FaGlobe } from "react-icons/fa6";
import "./styles/Education.css";

const EducationCerts = () => {
  return (
    <div className="education-section section-container" id="education">
      <div className="education-container">
        <h2>
          Education <span>&</span> Certifications
        </h2>

        <div className="education-grid">
          {/* Education Card */}
          <div className="edu-card">
            <h3>
              <FaGraduationCap style={{ color: "#aa42ff" }} /> Education
            </h3>
            <div className="edu-card-degree">
              B.Tech in Electronics & Communication Engineering
            </div>
            <div className="edu-card-inst">
              Bharati Vidyapeeth College of Engineering, Pune
            </div>
            <div className="edu-card-cgpa">CGPA: 8.6 / 10</div>
          </div>

          {/* Certifications Card */}
          <div className="edu-card">
            <h3>
              <FaAward style={{ color: "#aa42ff" }} /> Certifications
            </h3>
            <ul className="cert-list">
              <li className="cert-item">
                <span className="cert-title">Generative AI Certification</span>
                <span className="cert-org">Oracle</span>
              </li>
              <li className="cert-item">
                <span className="cert-title">
                  Concepts of Machine Learning & AI (Silver Medal)
                </span>
                <span className="cert-org">NPTEL</span>
              </li>
              <li className="cert-item">
                <span className="cert-title">Data Science for Python</span>
                <span className="cert-org">NPTEL</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Languages Box */}
        <div className="languages-box">
          <h4 style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <FaGlobe style={{ color: "#aa42ff" }} /> Languages Spoken
          </h4>
          <div className="lang-tags">
            <span className="lang-tag">English (Professional)</span>
            <span className="lang-tag">Hindi (Native / Fluent)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationCerts;

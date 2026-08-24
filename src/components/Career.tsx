import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Science Intern</h4>
                <h5>Prodigy InfoTech</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and optimized over five Python-based analytical applications utilizing Pandas, NumPy, and SQL. Built reusable scripts enhancing data processing efficiency by 30% and created reports reducing reporting effort by 35%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Web Developer</h4>
                <h5>Client Projects</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Designed, developed, and deployed six client websites using Wix, HTML, CSS, and JavaScript. Built responsive business and e-commerce websites with integrated payment gateways (Razorpay API) and contact forms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

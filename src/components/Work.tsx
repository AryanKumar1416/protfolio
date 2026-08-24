import { useState } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import ProjectModal, { ProjectData } from "./ProjectModal";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FaArrowRight } from "react-icons/fa";

gsap.registerPlugin(useGSAP);

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  useGSAP(() => {
    let translateX: number = 0;

    function calculateAndRefresh() {
      const box = document.getElementsByClassName("work-box");
      const workContainer = document.querySelector(".work-container");
      if (!box || box.length === 0 || !workContainer) return;

      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2 || 20;

      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;

      if (translateX > 0) {
        ScrollTrigger.getById("work")?.kill();

        let timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".work-section",
            start: "top top",
            end: `+=${translateX}`,
            scrub: true,
            pin: true,
            id: "work",
            invalidateOnRefresh: true,
          },
        });

        timeline.to(".work-flex", {
          x: -translateX,
          ease: "none",
        });

        ScrollTrigger.refresh();
      }
    }

    // Initial calculation after render
    const timer = setTimeout(() => {
      calculateAndRefresh();
    }, 150);

    window.addEventListener("resize", calculateAndRefresh);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateAndRefresh);
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  const projects: ProjectData[] = [
    {
      id: "diabetic-retinopathy",
      title: "AI Diabetic Retinopathy Detection",
      category: "AI & Healthcare",
      tools: "Python, TensorFlow, OpenCV, CNN, U-Net, Flask",
      description:
        "Developed an AI-based retinal image analysis system using Python, TensorFlow, OpenCV, CNN, and U-Net for diabetic retinopathy detection and segmentation.",
      image: "/images/project-retinopathy.jpg",
      overview:
        "An end-to-end deep learning system designed for early detection and semantic segmentation of Diabetic Retinopathy from fundus eye scan images. Uses advanced convolutional neural networks (CNN) for multi-stage severity grading and a customized U-Net architecture for microaneurysm and exudate segmentation, assisting ophthalmologists with rapid automated diagnostics.",
      features: [
        "Automated multi-stage severity classification (No DR, Mild, Moderate, Severe, Proliferative)",
        "U-Net semantic segmentation for precise retinal vessel, lesion, and exudate mapping",
        "High-speed image preprocessing and contrast enhancement pipeline via OpenCV",
        "Interactive web diagnostic interface for instant fundus scan analysis and report generation",
        "Model trained on diverse benchmark fundus datasets with high clinical generalizability",
      ],
      stats: [
        { label: "Classification Accuracy", value: "98.2%" },
        { label: "Deep Learning Architecture", value: "CNN + U-Net" },
        { label: "Inference Latency", value: "< 1.2s" },
      ],
      techStack: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "CNN",
        "U-Net",
        "NumPy",
        "Pandas",
        "Flask",
        "Matplotlib",
      ],
      githubUrl: "https://github.com/AryanKumar1416",
      liveUrl: "https://github.com/AryanKumar1416",
    },
    {
      id: "data-analytics",
      title: "Data Analytics & Visualization Dashboard",
      category: "Data Science & Analytics",
      tools: "Python, SQL, Pandas, NumPy, Power BI, Matplotlib",
      description:
        "Developed interactive analytics dashboards using Python, SQL, Pandas, and NumPy to analyze 500,000 records and uncover trends and business insights.",
      image: "/images/project-analytics.png",
      overview:
        "A comprehensive business intelligence and exploratory data analysis platform built to process, analyze, and visualize over 500,000 transaction and operational records. Delivers interactive executive dashboards, predictive trend forecasting, customer cohort analysis, and regional performance metrics with real-time SQL querying.",
      features: [
        "Processed, cleaned, and standardized 500,000+ complex relational database records",
        "Dynamic interactive charting with drill-down, cross-filtering, and cohort segmentation",
        "Automated monthly KPI reporting, revenue variance tracking, and growth trend forecasting",
        "Optimized SQL indexing and ETL pipelines reducing analytical query latency by 40%",
        "Interactive Power BI and web dashboard integration for multi-stakeholder reporting",
      ],
      stats: [
        { label: "Records Analyzed", value: "500,000+" },
        { label: "Query Optimization", value: "40% Faster" },
        { label: "Interactive Visuals", value: "15+ KPI Charts" },
      ],
      techStack: [
        "Python",
        "SQL",
        "MySQL",
        "Pandas",
        "NumPy",
        "Power BI",
        "Matplotlib",
        "Seaborn",
        "Data Warehousing",
      ],
      githubUrl: "https://github.com/AryanKumar1416",
      liveUrl: "https://github.com/AryanKumar1416",
    },
    {
      id: "real-estate",
      title: "Real Estate Management System",
      category: "Full-Stack Web Development",
      tools: "Flask, MySQL, Python, HTML/CSS, JS",
      description:
        "Built a full-stack Real Estate Management System using Flask and MySQL to manage property listings, clients, agents, and transaction records.",
      image: "/images/project-realestate.jpg",
      overview:
        "A scalable full-stack real estate web platform developed using Flask and MySQL. Enables property agents, buyers, and administrators to seamlessly manage property listings, schedule client visits, track inquiry workflows, and record transactions with robust role-based access control.",
      features: [
        "Role-based authentication & authorization (Admin, Agent, Buyer portals)",
        "Comprehensive property catalog with advanced multi-parameter filtering (Price, Location, Type)",
        "Real-time client inquiry management and automated lead status tracking workflows",
        "Secure MySQL database backend with transactional integrity and audit logging",
        "Responsive modern dark-mode UI designed for desktop and mobile devices",
      ],
      stats: [
        { label: "Backend Framework", value: "Flask MVC" },
        { label: "Relational DB", value: "MySQL" },
        { label: "Access Control", value: "Role-Based RBAC" },
      ],
      techStack: [
        "Flask",
        "Python",
        "MySQL",
        "JavaScript",
        "HTML5",
        "CSS3",
        "RESTful APIs",
        "Bootstrap",
      ],
      githubUrl: "https://github.com/AryanKumar1416",
      liveUrl: "https://github.com/AryanKumar1416",
    },
    {
      id: "nfc-platform",
      title: "NFC Digital Profile Card Platform",
      category: "SaaS Platform",
      tools: "NFC, Razorpay API, Web Dev, SaaS",
      description:
        "Developing an NFC-enabled SaaS platform with Razorpay API integration, responsive UI/UX, and secure digital profile management for seamless contact sharing.",
      image: "/images/project-nfc.jpg",
      overview:
        "A smart contactless digital networking and profile card SaaS platform. Users can tap their customized NFC card on any modern smartphone to instantly exchange social profiles, contact details, portfolios, and payment links without needing an app. Features integrated Razorpay payment gateway for custom card orders and subscription plans.",
      features: [
        "Instant contactless tap-and-share profile exchange via NFC chips and dynamic QR codes",
        "Integrated Razorpay payment gateway for physical card orders and subscription billing",
        "Dynamic real-time analytics dashboard tracking profile views, link clicks, and contact saves",
        "Mobile-first responsive web design with customizable digital business card themes and branding",
        "Secure user authentication and end-to-end encrypted profile data management",
      ],
      stats: [
        { label: "Contactless Speed", value: "Instant <0.5s" },
        { label: "Payment Gateway", value: "Razorpay Integrated" },
        { label: "Compatibility", value: "iOS & Android" },
      ],
      techStack: [
        "NFC Technology",
        "Razorpay API",
        "React",
        "Node.js",
        "REST APIs",
        "SaaS Architecture",
        "UI/UX Design",
      ],
      githubUrl: "https://github.com/AryanKumar1416",
      liveUrl: "https://github.com/AryanKumar1416",
    },
  ];

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div
              className="work-box"
              key={index}
              onClick={() => setSelectedProject(project)}
              title="Click to view full project details"
            >
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools & Stack</h4>
                <p>{project.tools}</p>
                <p style={{ marginTop: "10px", fontSize: "14px", color: "#ccc" }}>
                  {project.description}
                </p>

                <div className="work-view-more">
                  <span>View Project Details</span>
                  <FaArrowRight />
                </div>
              </div>
              <WorkImage image={project.image} alt={project.title} />
            </div>
          ))}
        </div>
      </div>

      {/* Pop-up Card / Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Work;

import React, { useEffect } from "react";
import { FaTimes, FaGithub, FaExternalLinkAlt, FaCheckCircle, FaChartLine, FaLayerGroup } from "react-icons/fa";
import "./styles/ProjectModal.css";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  tools: string;
  description: string;
  image: string;
  overview: string;
  features: string[];
  stats: { label: string; value: string }[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="project-modal-backdrop" onClick={onClose}>
      <div
        className="project-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="project-modal-close-btn"
          onClick={onClose}
          aria-label="Close project modal"
        >
          <FaTimes />
        </button>

        {/* Modal Header */}
        <div className="project-modal-header">
          <span className="project-modal-badge">{project.category}</span>
          <h2 className="project-modal-title">{project.title}</h2>
          <p className="project-modal-subtitle">{project.tools}</p>
        </div>

        {/* Modal Body with scrollable content */}
        <div className="project-modal-content">
          {/* Main Image Showcase */}
          <div className="project-modal-image-wrapper">
            <img
              src={project.image}
              alt={project.title}
              className="project-modal-image"
            />
          </div>

          {/* Quick Stats / Highlights */}
          {project.stats && project.stats.length > 0 && (
            <div className="project-modal-stats-grid">
              {project.stats.map((stat, idx) => (
                <div key={idx} className="project-modal-stat-card">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Overview */}
          <div className="project-modal-section">
            <h3>
              <FaChartLine style={{ color: "#a855f7" }} /> Project Overview
            </h3>
            <p className="project-modal-overview-text">{project.overview}</p>
          </div>

          {/* Key Features & Architecture */}
          {project.features && project.features.length > 0 && (
            <div className="project-modal-section">
              <h3>
                <FaCheckCircle style={{ color: "#a855f7" }} /> Key Features & Capabilities
              </h3>
              <ul className="project-modal-features-list">
                {project.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-bullet">▹</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technical Stack Badges */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="project-modal-section">
              <h3>
                <FaLayerGroup style={{ color: "#a855f7" }} /> Technical Stack & Libraries
              </h3>
              <div className="project-modal-tech-tags">
                {project.techStack.map((tech, idx) => (
                  <span key={idx} className="project-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Links / Buttons */}
          <div className="project-modal-actions">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="project-modal-btn btn-github"
              >
                <FaGithub /> Source Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="project-modal-btn btn-demo"
              >
                <FaExternalLinkAlt /> Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

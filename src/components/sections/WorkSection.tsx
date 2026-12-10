import React, { useState } from "react";
import type { ProjectItem } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";
import { ProjectModal } from "../ui/ProjectModal";
import { useScrambleHover } from "../../animations/textScramble";

interface WorkSectionProps {
  projects: ProjectItem[];
}

export const WorkSection: React.FC<WorkSectionProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="work" className="ag-section">
      <div className="ag-container">
        <SectionHead
          badge="PORTFOLIO TERPILIH"
          line1="PROYEK"
          line2="UNGGULAN"
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(60px, 10vh, 120px)",
          }}
        >
          {projects.map((project, index) => (
            <WorkItem
              key={project.id}
              project={project}
              index={index}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

interface WorkItemProps {
  project: ProjectItem;
  index: number;
  onSelect: () => void;
}

const WorkItem: React.FC<WorkItemProps> = ({ project, index, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const titleScramble = useScrambleHover(project.title);
  const linkScramble = useScrambleHover("Lihat Detail Proyek →");
  const isEven = index % 2 === 1;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
        gap: "clamp(30px, 5vw, 60px)",
        alignItems: "center",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Clip-Path Reveal & Parallax Zoom */}
      <div
        style={{
          order: isEven ? 2 : 1,
          width: "100%",
          height: "clamp(300px, 45vw, 480px)",
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#161616",
          border: "1px solid var(--border)",
          cursor: "pointer",
        }}
        onClick={onSelect}
      >
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: isHovered ? "scale(1.1)" : "scale(1.02)",
            transition: "transform 0.7s cubic-bezier(0.23, 1, 0.32, 1)",
          }}
          loading="lazy"
        />

        {/* Category Overlay Tag */}
        <div
          style={{
            position: "absolute",
            bottom: "16px",
            left: "16px",
            fontFamily: "var(--mono)",
            fontSize: "0.7rem",
            fontWeight: 700,
            color: "#ffffff",
            backgroundColor: "rgba(10, 10, 10, 0.8)",
            backdropFilter: "blur(8px)",
            padding: "6px 14px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            border: "1px solid var(--border)",
          }}
        >
          {project.category}
        </div>
      </div>

      {/* Info Container */}
      <div style={{ order: isEven ? 1 : 2 }}>
        {/* Number */}
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: "clamp(1.8rem, 3.5vw, 3.2rem)",
            fontWeight: 800,
            color: "var(--fg)",
            lineHeight: 1,
            marginBottom: "12px",
            opacity: 0.85,
          }}
        >
          {project.num}
        </div>

        {/* Project Title with Scramble Effect */}
        <h3
          onMouseEnter={titleScramble}
          onClick={onSelect}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "clamp(1.4rem, 2.8vw, 2.2rem)",
            fontWeight: 800,
            color: "var(--text)",
            lineHeight: 1.15,
            textTransform: "uppercase",
            letterSpacing: "-0.01em",
            marginBottom: "18px",
            cursor: "pointer",
            transition: "color 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
          onMouseOut={(e) => (e.currentTarget.style.color = "var(--text)")}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          style={{
            fontFamily: "var(--sans)",
            fontSize: "0.95rem",
            color: "var(--text-dim)",
            lineHeight: 1.7,
            marginBottom: "24px",
          }}
        >
          {project.desc}
        </p>

        {/* Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}>
          {project.tags.map((tag, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.68rem",
                color: "var(--text-dim)",
                border: "1px solid var(--border)",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                padding: "4px 10px",
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Link Button */}
        <button
          onClick={onSelect}
          onMouseEnter={linkScramble}
          className="ag-btn ag-btn--ghost"
          style={{ fontSize: "0.75rem", padding: "12px 24px" }}
        >
          Lihat Detail Proyek →
        </button>
      </div>
    </div>
  );
};

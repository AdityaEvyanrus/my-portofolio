import React from "react";
import type { ProjectItem } from "../../types/portfolio";
import { X, ExternalLink } from "lucide-react";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100010,
        backgroundColor: "rgba(10, 10, 10, 0.92)",
        backdropFilter: "blur(18px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(20px, 4vw, 40px)",
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "#111111",
          border: "1px solid var(--border)",
          maxWidth: "840px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--border)",
            color: "var(--text)",
            padding: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
            transition: "all 0.3s",
          }}
          aria-label="Tutup Detail"
        >
          <X size={20} />
        </button>

        {/* Project Image */}
        <div style={{ width: "100%", height: "clamp(260px, 40vh, 440px)", overflow: "hidden", position: "relative" }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              top: "16px",
              left: "16px",
              fontFamily: "var(--mono)",
              fontSize: "0.8rem",
              fontWeight: 700,
              backgroundColor: "var(--fg)",
              color: "#ffffff",
              padding: "4px 12px",
            }}
          >
            PROYEK #{project.num}
          </div>
        </div>

        {/* Content Details */}
        <div style={{ padding: "clamp(24px, 4vw, 36px)" }}>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.75rem",
              color: "var(--fg)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: "8px",
            }}
          >
            {project.category}
          </span>

          <h2
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              fontWeight: 800,
              color: "var(--text)",
              marginBottom: "16px",
              lineHeight: 1.1,
              textTransform: "uppercase",
            }}
          >
            {project.title}
          </h2>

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
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "32px" }}>
            {project.tags.map((tag, i) => (
              <span
                key={i}
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "0.7rem",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  padding: "6px 12px",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ag-btn ag-btn--primary"
              >
                Lihat Demo / Studi Kasus <ExternalLink size={14} />
              </a>
            )}
            <button onClick={onClose} className="ag-btn ag-btn--ghost">
              Kembali
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

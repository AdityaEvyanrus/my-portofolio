import React, { useState } from "react";
import type { EducationItem, ExperienceItem, TimelineTexts } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";
import { Briefcase, GraduationCap } from "lucide-react";

interface TimelineSectionProps {
  education: EducationItem[];
  experience: ExperienceItem[];
  timelineTexts?: TimelineTexts;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ education, experience, timelineTexts }) => {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  const badge = timelineTexts?.badge || "REKAM JEJAK & KREDIBILITAS";
  const title1 = timelineTexts?.title1 || "PENGALAMAN";
  const title2 = timelineTexts?.title2 || "& PENDIDIKAN";
  const expTabLabel = timelineTexts?.expTabLabel || "Pengalaman Kerja";
  const eduTabLabel = timelineTexts?.eduTabLabel || "Riwayat Pendidikan";

  return (
    <section id="timeline" className="ag-section">
      <div className="ag-container">
        <SectionHead
          badge={badge}
          line1={title1}
          line2={title2}
        />

        {/* Tab Switcher */}
        <div
          style={{
            display: "inline-flex",
            border: "1px solid var(--border)",
            backgroundColor: "rgba(255, 255, 255, 0.02)",
            marginBottom: "clamp(36px, 6vh, 60px)",
          }}
        >
          <button
            onClick={() => setActiveTab("experience")}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.78rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "12px 24px",
              border: "none",
              outline: "none",
              cursor: "pointer",
              backgroundColor: activeTab === "experience" ? "var(--fg)" : "transparent",
              color: activeTab === "experience" ? "#ffffff" : "var(--text-dim)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.3s ease",
            }}
          >
            <Briefcase size={16} /> {expTabLabel} ({experience.length})
          </button>
          <button
            onClick={() => setActiveTab("education")}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.78rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              padding: "12px 24px",
              border: "none",
              outline: "none",
              cursor: "pointer",
              backgroundColor: activeTab === "education" ? "var(--fg)" : "transparent",
              color: activeTab === "education" ? "#ffffff" : "var(--text-dim)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              transition: "all 0.3s ease",
            }}
          >
            <GraduationCap size={16} /> {eduTabLabel} ({education.length})
          </button>
        </div>

        {/* Experience Timeline */}
        {activeTab === "experience" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {experience.map((item, idx) => (
              <div
                key={item.id || idx}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border)",
                  padding: "clamp(24px, 4vw, 36px)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "24px",
                  transition: "border-color 0.3s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = "var(--fg)")}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.75rem",
                      color: "var(--fg)",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    {item.period}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.role}
                  </h3>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.85rem",
                      color: "var(--text-dim)",
                    }}
                  >
                    @ {item.company}
                  </span>
                </div>

                <div>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {item.description.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        style={{
                          fontFamily: "var(--sans)",
                          fontSize: "0.9rem",
                          color: "var(--text-dim)",
                          lineHeight: 1.6,
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                        }}
                      >
                        <span style={{ color: "var(--fg)", marginTop: "3px" }}>✦</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education Timeline */}
        {activeTab === "education" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {education.map((item, idx) => (
              <div
                key={item.id || idx}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border)",
                  padding: "clamp(24px, 4vw, 36px)",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                  gap: "24px",
                  transition: "border-color 0.3s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.borderColor = "var(--fg)")}
                onMouseOut={(e) => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.75rem",
                      color: "var(--fg)",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    {item.period}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "var(--text)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.degree}
                  </h3>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.85rem",
                      color: "var(--text-dim)",
                    }}
                  >
                    {item.institution}
                  </span>
                </div>

                <div>
                  {item.description && (
                    <p
                      style={{
                        fontFamily: "var(--sans)",
                        fontSize: "0.95rem",
                        color: "var(--text-dim)",
                        lineHeight: 1.65,
                      }}
                    >
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

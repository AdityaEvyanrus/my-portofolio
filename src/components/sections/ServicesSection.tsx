import React, { useState } from "react";
import type { ServiceItem, SkillGroup, LanguageItem, ServicesTexts } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";
import { useScrambleHover } from "../../animations/textScramble";
import { Globe } from "lucide-react";

interface ServicesSectionProps {
  services?: ServiceItem[];
  skills: SkillGroup[];
  languages: LanguageItem[];
  servicesTexts?: ServicesTexts;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ skills, languages, servicesTexts }) => {
  const badge = servicesTexts?.badge || "SPESIALISASI & KEAHLIAN";
  const title1 = servicesTexts?.title1 || "KEAHLIAN &";
  const title2 = servicesTexts?.title2 || "KEMAMPUAN BAHASA";
  const languagesTitle = servicesTexts?.languagesTitle || "KEMAMPUAN BAHASA & KOMUNIKASI";

  return (
    <section id="services" className="ag-section" style={{ scrollMarginTop: "80px" }}>
      {/* Anchor alias for #skills / #keahlian */}
      <span id="skills" style={{ position: "absolute", top: -80, left: 0 }} aria-hidden="true" />
      <span id="keahlian" style={{ position: "absolute", top: -80, left: 0 }} aria-hidden="true" />

      <div className="ag-container">
        <SectionHead
          badge={badge}
          line1={title1}
          line2={title2}
        />

        {/* Keahlian yang Dikuasai (Mastered Skills Showcase Rows) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginBottom: "clamp(50px, 8vh, 80px)",
            borderTop: "1px solid var(--border)",
          }}
        >
          {skills.map((group, idx) => (
            <SkillRow key={group.id || idx} group={group} index={idx} />
          ))}
        </div>

        {/* Kemampuan Bahasa & Komunikasi */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "clamp(40px, 6vh, 60px)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "28px",
            }}
          >
            <Globe size={16} color="var(--fg)" />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.78rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              {languagesTitle}
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {languages.map((lang) => (
              <div
                key={lang.id}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border)",
                  padding: "24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = "var(--fg)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "0.68rem",
                      color: "var(--text-dim)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      display: "block",
                      marginBottom: "4px",
                    }}
                  >
                    Bahasa
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--sans)",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--text)",
                    }}
                  >
                    {lang.name}
                  </span>
                </div>

                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "0.75rem",
                    color: "var(--fg)",
                    backgroundColor: "rgba(237, 87, 36, 0.08)",
                    padding: "6px 14px",
                    border: "1px solid rgba(237, 87, 36, 0.25)",
                    letterSpacing: "0.04em",
                  }}
                >
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillRow: React.FC<{ group: SkillGroup; index: number }> = ({ group, index }) => {
  const [hovered, setHovered] = useState(false);
  const nameScramble = useScrambleHover(group.name);
  const numStr = String(index + 1).padStart(2, "0");

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "clamp(36px, 5vw, 60px) 1.2fr 2fr",
        alignItems: "center",
        gap: "clamp(16px, 3vw, 32px)",
        padding: "clamp(24px, 4vh, 36px) 0",
        borderBottom: "1px solid var(--border)",
        transition: "all 0.35s cubic-bezier(0.23, 1, 0.32, 1)",
        transform: hovered ? "translateX(10px)" : "translateX(0px)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="ag-services__row"
    >
      {/* Number */}
      <span
        style={{
          fontFamily: "var(--mono)",
          fontSize: "1.2rem",
          fontWeight: 800,
          color: hovered ? "var(--fg)" : "var(--text-dim)",
          transition: "color 0.3s",
        }}
      >
        {numStr}
      </span>

      {/* Domain / Keahlian Name */}
      <span
        onMouseEnter={nameScramble}
        style={{
          fontFamily: "var(--sans)",
          fontSize: "clamp(1rem, 2vw, 1.35rem)",
          fontWeight: 700,
          color: hovered ? "var(--fg)" : "var(--text)",
          textTransform: "uppercase",
          letterSpacing: "-0.01em",
          transition: "color 0.3s",
          cursor: "crosshair",
        }}
      >
        {group.name}
      </span>

      {/* Tech Badges / Skills Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {group.items.map((skill, sIdx) => (
          <span
            key={sIdx}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: hovered ? "var(--text)" : "var(--text-dim)",
              backgroundColor: hovered ? "rgba(237, 87, 36, 0.08)" : "rgba(255, 255, 255, 0.03)",
              border: hovered ? "1px solid rgba(237, 87, 36, 0.3)" : "1px solid var(--border)",
              padding: "5px 12px",
              letterSpacing: "0.04em",
              transition: "all 0.25s ease",
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

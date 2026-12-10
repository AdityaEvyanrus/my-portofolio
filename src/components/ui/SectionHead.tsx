import React from "react";

interface SectionHeadProps {
  badge?: string;
  line1: string;
  line2?: string;
  className?: string;
}

export const SectionHead: React.FC<SectionHeadProps> = ({ badge, line1, line2, className = "" }) => {
  return (
    <div className={`ag-section-head ${className}`}>
      {badge && (
        <div
          style={{
            fontFamily: "var(--mono)",
            fontSize: "0.75rem",
            color: "var(--fg)",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: "16px",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "var(--fg)" }} />
          {badge}
        </div>
      )}

      {/* Row 1: Solid Typography */}
      <div className="ag-section-head__row">
        {line1.split("").map((char, index) => (
          <span key={index} className="ag-char">
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Row 2: Hollow Outlined Stroke Typography */}
      {line2 && (
        <div className="ag-section-head__row ag-section-head__row--outline">
          {line2.split("").map((char, index) => (
            <span key={index} className="ag-char">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

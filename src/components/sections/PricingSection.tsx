import React from "react";
import type { PricingPlan } from "../../types/portfolio";
import { SectionHead } from "../ui/SectionHead";
import { Check } from "lucide-react";
import { useScrambleHover } from "../../animations/textScramble";

interface PricingSectionProps {
  plans: PricingPlan[];
}

export const PricingSection: React.FC<PricingSectionProps> = ({ plans }) => {
  return (
    <section id="pricing" className="ag-section">
      <div className="ag-container">
        <SectionHead
          badge="PAKET & MODEL KERJASAMA"
          line1="BIAYA &"
          line2="KOLABORASI"
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "clamp(24px, 3vw, 36px)",
            alignItems: "stretch",
          }}
        >
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingCard: React.FC<{ plan: PricingPlan }> = ({ plan }) => {
  const ctaScramble = useScrambleHover(plan.ctaText);

  return (
    <div
      style={{
        backgroundColor: plan.featured ? "rgba(237, 87, 36, 0.04)" : "rgba(255, 255, 255, 0.02)",
        border: plan.featured ? "1px solid var(--fg)" : "1px solid var(--border)",
        padding: "clamp(30px, 5vw, 44px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        boxShadow: plan.featured ? "0 0 30px rgba(237, 87, 36, 0.12)" : "none",
        transition: "all 0.35s ease",
      }}
      onMouseOver={(e) => {
        if (!plan.featured) {
          e.currentTarget.style.borderColor = "var(--fg-dim)";
        }
      }}
      onMouseOut={(e) => {
        if (!plan.featured) {
          e.currentTarget.style.borderColor = "var(--border)";
        }
      }}
    >
      {/* Featured Badge */}
      {plan.featured && (
        <div
          style={{
            position: "absolute",
            top: -12,
            right: 24,
            backgroundColor: "var(--fg)",
            color: "#ffffff",
            fontFamily: "var(--mono)",
            fontSize: "0.65rem",
            fontWeight: 800,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            padding: "4px 14px",
          }}
        >
          Paling Populer
        </div>
      )}

      <div>
        <h3
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.35rem",
            fontWeight: 800,
            color: "var(--text)",
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          {plan.name}
        </h3>

        {/* Price Tag */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "6px",
            marginBottom: "18px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)",
              fontWeight: 800,
              color: plan.featured ? "var(--fg)" : "var(--text)",
            }}
          >
            {plan.price}
          </span>
          {plan.period && (
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.78rem",
                color: "var(--text-dim)",
              }}
            >
              {plan.period}
            </span>
          )}
        </div>

        <p
          style={{
            fontFamily: "var(--sans)",
            fontSize: "0.9rem",
            color: "var(--text-dim)",
            lineHeight: 1.6,
            marginBottom: "28px",
          }}
        >
          {plan.desc}
        </p>

        {/* Feature List */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            marginBottom: "36px",
            borderTop: "1px solid var(--border)",
            paddingTop: "24px",
          }}
        >
          {plan.features.map((feat, idx) => (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                fontFamily: "var(--sans)",
                fontSize: "0.88rem",
                color: "var(--text)",
                lineHeight: 1.45,
              }}
            >
              <Check size={16} color="var(--fg)" style={{ flexShrink: 0, marginTop: "2px" }} />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <a
        href="#contact"
        onMouseEnter={ctaScramble}
        className={plan.featured ? "ag-btn ag-btn--primary" : "ag-btn ag-btn--ghost"}
        style={{ width: "100%", textAlign: "center" }}
      >
        {plan.ctaText}
      </a>
    </div>
  );
};

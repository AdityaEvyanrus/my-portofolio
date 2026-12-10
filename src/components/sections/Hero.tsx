import React, { useState, useEffect } from "react";
import type { PersonalInfo } from "../../types/portfolio";
import { useScrambleHover } from "../../animations/textScramble";
import { ParticleField } from "../../three/ParticleField";

interface HeroProps {
  personal: PersonalInfo;
  marqueeItems: string[];
}

export const Hero: React.FC<HeroProps> = ({ personal, marqueeItems }) => {
  const [mousePos, setMousePos] = useState({ x: 500, y: 300 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const ctaGalleryText = personal.ctaGalleryText || "Lihat Galeri";
  const ctaContactText = personal.ctaContactText || "Hubungi Saya →";
  const scrollText = personal.scrollText || "GULIR";

  const badgeScramble = useScrambleHover(personal.badge);
  const seeGalleryScramble = useScrambleHover(ctaGalleryText);
  const contactScramble = useScrambleHover(ctaContactText);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "clamp(100px, 14vh, 140px)",
        paddingBottom: "40px",
        overflow: "hidden",
      }}
    >
      {/* 3D WebGL Particle Field in Background */}
      <ParticleField />

      {/* Mouse Following Glow Orb */}
      <div
        style={{
          position: "fixed",
          top: mousePos.y,
          left: mousePos.x,
          width: 480,
          height: 480,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(237, 87, 36, 0.12) 0%, rgba(237, 87, 36, 0) 70%)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 1,
          transition: "top 0.15s ease-out, left 0.15s ease-out",
        }}
        aria-hidden="true"
      />

      {/* Hero Animated Background Grid, Scanline, & Pulses */}
      <div className="hero-bg" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }} aria-hidden="true">
        <div className="hero-bg__pulses">
          <div className="hero-bg__pulse-track"><div className="hero-bg__pulse" /></div>
          <div className="hero-bg__pulse-track"><div className="hero-bg__pulse" /></div>
          <div className="hero-bg__pulse-track"><div className="hero-bg__pulse" /></div>
          <div className="hero-bg__pulse-track"><div className="hero-bg__pulse" /></div>
          <div className="hero-bg__pulse-track"><div className="hero-bg__pulse" /></div>
        </div>

        {/* Scan Laser */}
        <div className="hero-bg__scan" />

        {/* Ambient Floating Particles */}
        <div className="bg-particle" style={{ width: 4, height: 4, left: "15%", top: "-10px", animationDuration: "8s" }} />
        <div className="bg-particle" style={{ width: 3, height: 3, left: "45%", top: "-10px", animationDuration: "11s", animationDelay: "2s" }} />
        <div className="bg-particle" style={{ width: 4, height: 4, left: "75%", top: "-10px", animationDuration: "9s", animationDelay: "1s" }} />
        <div className="bg-particle" style={{ width: 2, height: 2, left: "90%", top: "-10px", animationDuration: "12s", animationDelay: "3s" }} />

        {/* Breathing Glow Orbs */}
        <div className="hero-bg__glow" />
      </div>

      {/* Decorative Corner Brackets */}
      <div className="ag-corner ag-corner--tl">+</div>
      <div className="ag-corner ag-corner--tr">+</div>
      <div className="ag-corner ag-corner--bl">+</div>
      <div className="ag-corner ag-corner--br">+</div>

      {/* Rotating Geometric SVG Badges */}
      <div
        style={{
          position: "absolute",
          top: "18%",
          left: "clamp(20px, 6vw, 80px)",
          opacity: 0.18,
          pointerEvents: "none",
          zIndex: 2,
        }}
        className="hidden lg:block"
        aria-hidden="true"
      >
        <svg className="ag-spin" width="80" height="80" viewBox="0 0 80 80">
          <path d="M40 0L43 37L80 40L43 43L40 80L37 43L0 40L37 37Z" fill="var(--fg)" />
        </svg>
      </div>

      <div
        style={{
          position: "absolute",
          top: "22%",
          right: "clamp(20px, 6vw, 80px)",
          opacity: 0.18,
          pointerEvents: "none",
          zIndex: 2,
        }}
        className="hidden lg:block"
        aria-hidden="true"
      >
        <svg className="ag-spin-reverse" width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" stroke="var(--fg)" strokeWidth="1" fill="none" />
          <circle cx="40" cy="40" r="18" stroke="var(--text)" strokeWidth="1" fill="none" />
          <line x1="40" y1="4" x2="40" y2="76" stroke="var(--fg)" strokeWidth="0.5" />
          <line x1="4" y1="40" x2="76" y2="40" stroke="var(--fg)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Central Content */}
      <div
        className="ag-container"
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Scramble Text Badge */}
        <div
          onMouseEnter={badgeScramble}
          style={{
            fontFamily: "var(--mono)",
            fontSize: "clamp(0.7rem, 1.2vw, 0.85rem)",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--text-dim)",
            border: "1px solid var(--border)",
            backgroundColor: "rgba(240, 236, 228, 0.03)",
            padding: "8px 20px",
            marginBottom: "clamp(24px, 4vh, 36px)",
            cursor: "crosshair",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = "var(--fg)";
            e.currentTarget.style.color = "var(--fg)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.color = "var(--text-dim)";
          }}
        >
          {personal.badge}
        </div>

        {/* Grand Hero Heading Typography */}
        {(() => {
          const isLegacy = personal.heroHeadline1 === "KREATIF &" || !personal.heroHeadline1;
          const line1 = isLegacy ? "HAI, SAYA" : personal.heroHeadline1;
          const line2 = isLegacy ? "" : personal.heroHeadline2;
          const lineAccent = isLegacy ? "ARYA PRATAMA" : (personal.heroHeadlineAccent || "ARYA PRATAMA");

          return (
            <h1
              style={{
                margin: 0,
                padding: 0,
                lineHeight: 0.95,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
                marginBottom: "clamp(24px, 4vh, 36px)",
              }}
            >
              {/* Row 1 */}
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "clamp(2.8rem, 8.5vw, 6.8rem)",
                  fontWeight: 800,
                  color: "var(--text)",
                  overflow: "hidden",
                }}
              >
                {line1.split("").map((char, i) => (
                  <span key={i} className="ag-char">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>

              {/* Row 2 (if present) */}
              {line2 && (
                <div
                  style={{
                    fontFamily: "var(--sans)",
                    fontSize: "clamp(2.8rem, 8.5vw, 6.8rem)",
                    fontWeight: 800,
                    color: "var(--text)",
                    overflow: "hidden",
                  }}
                >
                  {line2.split("").map((char, i) => (
                    <span key={i} className="ag-char">
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </div>
              )}

              {/* Row 3 (Accent Flame Color) */}
              <div
                style={{
                  fontFamily: "var(--sans)",
                  fontSize: "clamp(2.8rem, 8.5vw, 6.8rem)",
                  fontWeight: 800,
                  color: "var(--fg)",
                  overflow: "hidden",
                }}
              >
                {lineAccent.split("").map((char, i) => (
                  <span key={i} className="ag-char">
                    {char === " " ? "\u00A0" : char}
                  </span>
                ))}
              </div>
            </h1>
          );
        })()}

        {/* Quotes / Kata-kata Mutiara di bawah nama */}
        {personal.quote && (
          <div
            style={{
              position: "relative",
              maxWidth: "700px",
              padding: "16px 24px",
              marginBottom: personal.shortBio && personal.shortBio.trim() !== "" ? "clamp(18px, 3vh, 26px)" : "clamp(32px, 5vh, 48px)",
              borderLeft: "3px solid var(--fg)",
              backgroundColor: "rgba(237, 87, 36, 0.06)",
              backdropFilter: "blur(8px)",
              textAlign: "left",
            }}
          >
            <div
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.68rem",
                color: "var(--fg)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                marginBottom: "6px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <span>✦</span> QUOTE / KATA-KATA
            </div>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--mono)",
                fontSize: "clamp(0.88rem, 1.5vw, 1.08rem)",
                fontStyle: "italic",
                color: "var(--text)",
                lineHeight: 1.6,
              }}
            >
              {personal.quote}
            </p>
          </div>
        )}

        {/* Subtitle / Bio (Hanya tampil jika diisi) */}
        {personal.shortBio && personal.shortBio.trim() !== "" && (
          <p
            style={{
              fontFamily: "var(--sans)",
              fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)",
              color: "var(--text-dim)",
              maxWidth: "680px",
              lineHeight: 1.65,
              marginBottom: "clamp(32px, 5vh, 44px)",
            }}
          >
            {personal.shortBio}
          </p>
        )}

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
            justifyContent: "center",
            marginBottom: "clamp(40px, 6vh, 60px)",
          }}
        >
          <a
            href="#gallery"
            onMouseEnter={seeGalleryScramble}
            className="ag-btn ag-btn--primary"
          >
            {ctaGalleryText}
          </a>
          <a
            href="#contact"
            onMouseEnter={contactScramble}
            className="ag-btn ag-btn--ghost"
          >
            {ctaContactText}
          </a>
        </div>

        {/* Scroll Indicator */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
            opacity: 0.7,
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              backgroundColor: "var(--fg)",
              animation: "trackPulse 2.5s infinite ease-in-out",
            }}
          />
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "var(--text-dim)",
              textTransform: "uppercase",
            }}
          >
            {scrollText}
          </span>
        </div>
      </div>

      {/* Marquee Ticker at Bottom of Hero */}
      <div
        className="ag-ticker"
        style={{
          width: "100%",
          position: "relative",
          zIndex: 3,
          marginTop: "clamp(40px, 6vh, 60px)",
        }}
      >
        <div className="ag-ticker-track">
          {marqueeItems.concat(marqueeItems).map((item, idx) => (
            <span key={idx}>
              <b>✦</b> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

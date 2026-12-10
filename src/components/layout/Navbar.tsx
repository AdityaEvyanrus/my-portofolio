import React, { useState } from "react";
import { useScrambleHover } from "../../animations/textScramble";
import type { NavTexts } from "../../types/portfolio";

interface NavbarProps {
  brandName?: string;
  onNavigateToGenerator?: () => void;
  isGeneratorActive?: boolean;
  navTexts?: NavTexts;
}

export const Navbar: React.FC<NavbarProps> = ({
  brandName = "ARYA PRATAMA",
  onNavigateToGenerator: _onNavigateToGenerator,
  navTexts,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const homeLabel = navTexts?.home || "Beranda";
  const aboutLabel = navTexts?.about || "Tentang";
  const galleryLabel = navTexts?.gallery || "Galeri";
  const timelineLabel = navTexts?.timeline || "Pengalaman";
  const skillsLabel = navTexts?.skills || "Keahlian";
  const contactLabel = navTexts?.contact || "Kontak";
  const ctaLabel = navTexts?.ctaButton || "Hubungi Saya →";

  const homeScramble = useScrambleHover(homeLabel);
  const aboutScramble = useScrambleHover(aboutLabel);
  const galleryScramble = useScrambleHover(galleryLabel);
  const timelineScramble = useScrambleHover(timelineLabel);
  const skillsScramble = useScrambleHover(skillsLabel);
  const contactScramble = useScrambleHover(contactLabel);

  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMobile = () => {
    const next = !mobileOpen;
    setMobileOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          width: "100%",
          maxWidth: "100vw",
          boxSizing: "border-box",
          zIndex: 99990,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px clamp(16px, 3vw, 40px)",
          backgroundColor: "rgba(10, 10, 10, 0.85)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid var(--border)",
        }}
        aria-label="Main Navigation"
      >
        {/* Brand Logo */}
        <a
          href="#hero"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            color: "var(--text)",
            flexShrink: 1,
            minWidth: 0,
          }}
          className="ag-logo-group"
        >
          {/* Logo SVG with hover-rotating star */}
          <svg width="30" height="30" viewBox="0 0 80 80" fill="none" style={{ flexShrink: 0 }}>
            <circle cx="40" cy="40" r="38" stroke="rgba(240, 236, 228, 0.2)" strokeWidth="1" fill="none" />
            <path
              d="M40 8L44 36L72 40L44 44L40 72L36 44L8 40L36 36Z"
              fill="var(--fg)"
              style={{
                transformOrigin: "40px 40px",
                transition: "transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
              }}
              className="ag-logo-star"
            />
          </svg>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "clamp(0.72rem, 2vw, 0.85rem)",
              fontWeight: 800,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {brandName}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="ag-desktop-nav">
          <a
            href="#hero"
            onMouseEnter={homeScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {homeLabel}
          </a>
          <a
            href="#about"
            onMouseEnter={aboutScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {aboutLabel}
          </a>
          <a
            href="#gallery"
            onMouseEnter={galleryScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {galleryLabel}
          </a>
          <a
            href="#timeline"
            onMouseEnter={timelineScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {timelineLabel}
          </a>
          <a
            href="#services"
            onMouseEnter={skillsScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {skillsLabel}
          </a>
          <a
            href="#contact"
            onMouseEnter={contactScramble}
            style={{
              fontFamily: "var(--mono)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              textDecoration: "none",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              transition: "color 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = "var(--fg)")}
            onMouseOut={(e) => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {contactLabel}
          </a>
        </div>

        {/* Action Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
          {/* Language Switcher Badge */}
          <div
            style={{
              display: "flex",
              border: "1px solid var(--border)",
              backgroundColor: "rgba(240, 236, 228, 0.03)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: "0.62rem",
                fontWeight: 700,
                color: "var(--fg)",
                backgroundColor: "rgba(237, 87, 36, 0.1)",
                padding: "6px 8px",
                lineHeight: 1,
              }}
            >
              ID
            </span>
          </div>

          {/* Menu Toggle Button (Visible on Desktop & Mobile) */}
          <button
            onClick={toggleMobile}
            style={{
              background: "rgba(240, 236, 228, 0.04)",
              border: "1px solid var(--border)",
              cursor: "pointer",
              padding: "7px 9px",
              flexDirection: "column",
              gap: "4.5px",
              alignItems: "center",
              justifyContent: "center",
              minWidth: "36px",
              minHeight: "36px",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = "var(--fg)";
              e.currentTarget.style.backgroundColor = "rgba(237, 87, 36, 0.08)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.backgroundColor = "rgba(240, 236, 228, 0.04)";
            }}
            className="ag-menu-btn"
            aria-label="Toggle Navigation Drawer"
            title="Menu"
          >
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1.5px",
                backgroundColor: "var(--text)",
                transition: "all 0.3s ease",
              }}
            />
            <span
              style={{
                display: "block",
                width: "12px",
                height: "1.5px",
                backgroundColor: "var(--fg)",
                alignSelf: "flex-end",
                transition: "all 0.3s ease",
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1.5px",
                backgroundColor: "var(--text)",
                transition: "all 0.3s ease",
              }}
            />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Drawer */}
      <div
        className={`ag-mobile-drawer ${mobileOpen ? "ag-mobile-drawer--open" : ""}`}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(10, 10, 10, 0.98)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          zIndex: 100000,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "24px",
          transition: "all 0.45s cubic-bezier(0.23, 1, 0.32, 1)",
          transform: mobileOpen ? "translateY(0)" : "translateY(-100%)",
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? "all" : "none",
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeMobile}
          style={{
            position: "absolute",
            top: "24px",
            right: "24px",
            background: "none",
            border: "1px solid var(--border)",
            color: "var(--text)",
            fontFamily: "var(--mono)",
            fontSize: "1rem",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
          }}
          aria-label="Tutup Menu"
        >
          ✕
        </button>

        <a
          href="#hero"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {homeLabel}
        </a>
        <a
          href="#about"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {aboutLabel}
        </a>
        <a
          href="#gallery"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {galleryLabel}
        </a>
        <a
          href="#timeline"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {timelineLabel}
        </a>
        <a
          href="#services"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {skillsLabel}
        </a>
        <a
          href="#contact"
          onClick={closeMobile}
          style={{
            fontFamily: "var(--sans)",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "var(--text)",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "-0.02em",
          }}
        >
          {contactLabel}
        </a>

        <div style={{ marginTop: "16px" }}>
          <a
            href="#contact"
            onClick={closeMobile}
            className="ag-btn ag-btn--primary"
            style={{ fontSize: "0.75rem", padding: "10px 24px" }}
          >
            {ctaLabel}
          </a>
        </div>
      </div>
    </>
  );
};

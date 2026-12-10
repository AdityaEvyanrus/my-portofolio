import React, { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Check if preloader was already shown this session
    if (sessionStorage.getItem("ag_preloader_seen")) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          sessionStorage.setItem("ag_preloader_seen", "true");
          setTimeout(() => setIsFading(true), 150);
          setTimeout(() => onComplete(), 650);
          return 100;
        }
        const jump = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + jump, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (progress >= 100 && !isFading) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100000,
        backgroundColor: "var(--bg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--sans)",
        opacity: isFading ? 0 : 1,
        transition: "opacity 0.5s cubic-bezier(0.23, 1, 0.32, 1)",
        pointerEvents: isFading ? "none" : "all",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          width: 220,
        }}
      >
        {/* Monogram Logo */}
        <svg width="46" height="46" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M40 0L44 36L80 40L44 44L40 80L36 44L0 40L36 36Z"
            fill="var(--fg)"
          />
          <circle cx="40" cy="40" r="36" stroke="rgba(237, 87, 36, 0.3)" strokeWidth="1" fill="none" />
        </svg>

        {/* Minimalist Progress Bar */}
        <div
          style={{
            width: "100%",
            height: 1,
            backgroundColor: "var(--fg-faint)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              backgroundColor: "var(--fg)",
              transition: "width 0.08s linear",
              boxShadow: "0 0 8px rgba(237, 87, 36, 0.8)",
            }}
          />
        </div>

        {/* Numeric Progress Counter */}
        <span
          style={{
            fontFamily: "var(--mono)",
            fontSize: "0.7rem",
            color: "var(--text-dim)",
            letterSpacing: "0.2em",
          }}
        >
          {progress.toString().padStart(3, "0")} %
        </span>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from "react";

interface PageTransitionProps {
  isNavigating: boolean;
  onTransitionEnd?: () => void;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ isNavigating, onTransitionEnd }) => {
  const [phase, setPhase] = useState<"idle" | "covering" | "revealing">("idle");

  useEffect(() => {
    if (!isNavigating) return;

    const startTimer = setTimeout(() => {
      setPhase("covering");
      const coverTimer = setTimeout(() => {
        setPhase("revealing");
        const revealTimer = setTimeout(() => {
          setPhase("idle");
          if (onTransitionEnd) onTransitionEnd();
        }, 600);
        return () => clearTimeout(revealTimer);
      }, 500);
      return () => clearTimeout(coverTimer);
    }, 0);

    return () => clearTimeout(startTimer);
  }, [isNavigating, onTransitionEnd]);

  if (phase === "idle") return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      {/* Panel 1: Orange Left */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "33.334%",
          height: "100%",
          backgroundColor: "var(--fg)",
          transform: phase === "covering" ? "translateY(0%)" : "translateY(101%)",
          transition: "transform 0.55s cubic-bezier(0.77, 0, 0.18, 1)",
        }}
      />

      {/* Panel 2: Black Center */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "33.334%",
          width: "33.334%",
          height: "100%",
          backgroundColor: "#0a0a0a",
          transform: phase === "covering" ? "translateY(0%)" : "translateY(101%)",
          transition: "transform 0.55s cubic-bezier(0.77, 0, 0.18, 1) 0.06s",
        }}
      />

      {/* Panel 3: Orange Right */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "66.667%",
          width: "33.334%",
          height: "100%",
          backgroundColor: "var(--fg)",
          transform: phase === "covering" ? "translateY(0%)" : "translateY(101%)",
          transition: "transform 0.55s cubic-bezier(0.77, 0, 0.18, 1) 0.12s",
        }}
      />

      {/* Logo in Center */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: phase === "covering" ? 1 : 0,
          transition: "opacity 0.3s ease 0.15s",
          zIndex: 2,
        }}
      >
        <svg width="60" height="60" viewBox="0 0 80 80" fill="none">
          <path d="M40 0L44 36L80 40L44 44L40 80L36 44L0 40L36 36Z" fill="#ffffff" />
        </svg>
      </div>
    </div>
  );
};

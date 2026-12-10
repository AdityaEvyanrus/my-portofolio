import React, { useEffect, useState, useRef } from "react";

export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const trailPos = useRef({ x: -100, y: -100 });
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only show custom cursor on non-touch pointer devices
    if (!window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("a") ||
          target.closest("button") ||
          target.getAttribute("role") === "button" ||
          target.dataset.scramble !== undefined)
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    // Smooth animation loop for the trailing glow dot
    let animId: number;
    const updateTrail = () => {
      trailPos.current.x += (pos.x - trailPos.current.x) * 0.2;
      trailPos.current.y += (pos.y - trailPos.current.y) * 0.2;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${trailPos.current.x}px, ${trailPos.current.y}px) translate(-50%, -50%)`;
      }
      animId = requestAnimationFrame(updateTrail);
    };
    animId = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, [pos, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Trailing Dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: isHovered ? 42 : 18,
          height: isHovered ? 42 : 18,
          borderRadius: "50%",
          backgroundColor: isHovered ? "rgba(237, 87, 36, 0.15)" : "rgba(237, 87, 36, 0.5)",
          border: isHovered ? "1px solid var(--fg)" : "none",
          pointerEvents: "none",
          zIndex: 999998,
          transition: "width 0.25s ease, height 0.25s ease, background-color 0.25s ease, border 0.25s ease",
          boxShadow: isHovered ? "0 0 16px rgba(237, 87, 36, 0.35)" : "none",
        }}
        aria-hidden="true"
      />

      {/* Immediate Crosshair Center Point */}
      <div
        style={{
          position: "fixed",
          top: pos.y,
          left: pos.x,
          width: 4,
          height: 4,
          borderRadius: "50%",
          backgroundColor: "var(--fg)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 999999,
        }}
        aria-hidden="true"
      />
    </>
  );
};

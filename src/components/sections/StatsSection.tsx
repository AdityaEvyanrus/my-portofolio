import React, { useEffect, useState, useRef } from "react";
import type { StatItem } from "../../types/portfolio";

interface StatsSectionProps {
  stats: StatItem[];
}

export const StatsSection: React.FC<StatsSectionProps> = ({ stats }) => {
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));
  const sectionRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          // Animate counters
          stats.forEach((item, index) => {
            const target = item.value;
            const duration = 1600;
            const startTime = performance.now();

            const step = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out quart
              const ease = 1 - Math.pow(1 - progress, 4);
              const current = Math.floor(ease * target);

              setCounts((prev) => {
                const next = [...prev];
                next[index] = current;
                return next;
              });

              if (progress < 1) {
                requestAnimationFrame(step);
              }
            };
            requestAnimationFrame(step);
          });
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [stats]);

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: "rgba(10, 10, 10, 0.95)",
        borderBottom: "1px solid var(--border)",
        padding: "clamp(40px, 6vh, 60px) 0",
      }}
    >
      <div className="ag-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "clamp(24px, 4vw, 40px)",
            textAlign: "center",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                padding: "20px 0",
                borderRight: i < stats.length - 1 ? "1px solid var(--border)" : "none",
              }}
              className={i < stats.length - 1 ? "md:border-r border-none" : ""}
            >
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
                  fontWeight: 800,
                  color: "var(--text)",
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span>{counts[i]}</span>
                {stat.suffix && (
                  <span style={{ color: "var(--fg)", marginLeft: "4px" }}>
                    {stat.suffix}
                  </span>
                )}
              </div>
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "0.78rem",
                  color: "var(--text-dim)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

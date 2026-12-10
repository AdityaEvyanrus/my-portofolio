/**
 * Text scramble animation util (exact implementation from K3 Studios reference)
 * Scrambles characters rapidly with special cyber glyphs on hover.
 */

const SCRAMBLE_CHARS = "*&@#%$-_:/;!?+=<>";

export function useScrambleHover(originalText: string) {
  return (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const text = originalText || el.textContent || "";
    if (!text) return;

    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < iteration) return text[index];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

      iteration += 0.5;
      if (iteration >= text.length) {
        clearInterval(interval);
        el.textContent = text;
      }
    }, 35);

    const onLeave = () => {
      clearInterval(interval);
      el.textContent = text;
      el.removeEventListener("mouseleave", onLeave);
    };
    el.addEventListener("mouseleave", onLeave);
  };
}

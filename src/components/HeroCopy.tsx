import { Link } from "@tanstack/react-router";
import { jump } from "@/components/site";
import { heroCopy } from "@/lib/content";

export function Ctas({ center = false }: { center?: boolean }) {
  return (
    <div className={`rise flex flex-wrap gap-4 ${center ? "justify-center" : ""}`} style={{ animationDelay: "1900ms" }}>
      <Link {...jump("collections")} className="btn-primary">{heroCopy.primary} <span aria-hidden>→</span></Link>
      <Link {...jump("enquire")} className="btn-ghost">{heroCopy.secondary}</Link>
    </div>
  );
}

/** Small line, bottom left of every hero: "20+ years of precision metal fabrication · Bengaluru". */
export function HeroNote() {
  return (
    <p className="rise absolute bottom-7 left-6 md:left-12 z-10 hidden md:block text-[10px] uppercase tracking-[0.35em] text-steel" style={{ animationDelay: "2300ms" }}>
      {heroCopy.note}
    </p>
  );
}

/** First hero line split for two-line layouts: "Not just" / "designed." */
export const heroLineOne = (() => {
  const l = heroCopy.lines[0];
  const i = l.lastIndexOf(" ");
  return [l.slice(0, i), l.slice(i + 1)] as const;
})();

export function ScrollCue() {
  return (
    <a href="#intro" aria-label="Scroll down" className="rise absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3" style={{ animationDelay: "2300ms" }}>
      <span className="text-[9px] uppercase tracking-[0.4em] text-steel">Scroll</span>
      <span className="relative block h-12 w-px bg-steel/25 overflow-hidden"><span className="scroll-dot" /></span>
    </a>
  );
}

import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Reveal, collectionLinks } from "@/components/site";

/** Sticky tab row shared by the three collection pages. `children` adds page-level controls (e.g. filters). */
export function CollectionsNav({ children }: { children?: ReactNode }) {
  return (
    <nav aria-label="Collections" className="sticky top-[68px] md:top-[76px] z-30 bg-background/90 backdrop-blur-xl border-b border-steel/15">
      <ul className="flex gap-8 overflow-x-auto px-6 md:px-12 py-4 text-[10px] uppercase tracking-[0.3em] whitespace-nowrap text-foreground/70 [scrollbar-width:none]">
        {collectionLinks.map((c) => (
          <li key={c.to}><Link to={c.to} className="link-line hover:text-foreground" activeProps={{ className: "text-foreground link-active", "aria-current": "page" }}>{c.label}</Link></li>
        ))}
      </ul>
      {children}
    </nav>
  );
}

/** Specification list for a collection or series. */
export function Specs({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <dl className="mt-8 divide-y divide-steel/15 border-y border-steel/15 text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5">
          <dt className="text-[10px] uppercase tracking-[0.24em] text-steel pt-0.5">{k}</dt>
          <dd className="font-light text-foreground/85 leading-relaxed">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Image + copy row, alternating sides. */
export function CollectionRow({ id, index, total, image, pos = "center", alt, children, flip }: { id: string; index: number; total: number; image: string; pos?: string; alt: string; children: ReactNode; flip: boolean }) {
  return (
    <section id={id} className="scroll-mt-40 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
      <Reveal className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <div className="group overflow-hidden aspect-[4/3] md:aspect-[16/11] bg-card">
          <img src={image} alt={alt} loading="lazy" style={{ objectPosition: pos }} className="h-full w-full object-cover scale-[1.3] transition-transform duration-[2000ms] group-hover:scale-[1.25]" />
        </div>
        <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-steel">Illustrative image — collection photography to follow</p>
      </Reveal>
      <div className="md:col-span-5">
        <Reveal><p className="text-xs text-steel tabular-nums">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p></Reveal>
        <Reveal delay={100}>{children}</Reveal>
      </div>
    </section>
  );
}

export const enquireLink = "mt-8 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line";

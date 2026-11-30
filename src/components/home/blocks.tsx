/**
 * Homepage sections from the copy deck (1.2–1.12), shared by the baseline home and all four
 * concepts. Styled only with semantic tokens + `font-exp`, so each concept's palette and
 * display face carry through. Concept files keep their own art direction for the material
 * intro, collections showcase, craft and closing CTA.
 */
import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Award, Cog, Crosshair, Droplets, Layers, ShieldCheck, Sparkles, VolumeX, type LucideIcon } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/site";
import {
  advantage, beyondKitchen, brochure, faq, finishes, kitchenCollections, kitchensSection, materialStory, pillars,
  steelVsWood, trustBar, whatsappLink, type AdvantageIcon, type Collection,
} from "@/lib/content";
import { pad } from "@/components/experiences/primitives";
import { isIndianMobile } from "@/lib/utils";

const wrap = "px-6 md:px-12";
const linkCta = "inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line";

/* ── 1.2 Trust bar ── */
export function TrustBar() {
  return (
    <section aria-label="Why clients trust STELAARC" className={`${wrap} relative z-10`}>
      <ul className="grid grid-cols-2 md:grid-cols-5 border-y border-foreground/15">
        {trustBar.map((t, i) => (
          <li key={t} className={`flex items-center justify-center px-3 py-5 md:py-7 text-center text-[10px] md:text-[11px] uppercase tracking-[0.22em] text-foreground/75 border-foreground/10 ${i % 2 === 0 ? "border-r" : ""} md:border-r md:last:border-r-0 ${i < 4 ? "border-b md:border-b-0" : "col-span-2 md:col-span-1"}`}>
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 1.3 Material: pillars grid (concept intros reuse it under their own headline) ── */
export function Pillars({ className = "" }: { className?: string }) {
  return (
    <ul className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10 border border-foreground/10 ${className}`}>
      {pillars.map((p, i) => (
        <li key={p.t} className="bg-background">
          <Reveal delay={i * 90} className="h-full p-8 md:p-10">
            <span className="text-[11px] tabular-nums text-steel">{pad(i + 1)}</span>
            <h3 className="font-exp mt-8 text-2xl xl:text-3xl font-light">{p.t}</h3>
            <p className="mt-4 text-[15px] font-light leading-relaxed text-foreground/70">{p.d}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function MaterialSection() {
  return (
    <section id="intro" aria-labelledby="material-h" className={`${wrap} py-24 md:py-36`}>
      <div className="grid md:grid-cols-12 gap-10">
        <SectionHeading eyebrow={materialStory.eyebrow} lead={materialStory.title} accent={materialStory.accent} id="material-h" className="md:col-span-6" size="text-4xl md:text-7xl" />
        <div className="md:col-span-5 md:col-start-8 md:pt-16">
          <Reveal delay={150}><p className="text-lg font-light leading-relaxed text-foreground/75">{materialStory.text}</p></Reveal>
          <Reveal delay={220}><Link to="/why-steel" className={`${linkCta} mt-10`}>{materialStory.cta} <span aria-hidden>→</span></Link></Reveal>
        </div>
      </div>
      <Pillars className="mt-16 md:mt-24" />
    </section>
  );
}

/* ── 1.4 Steel vs wood ── */
function Mark({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <span className="font-medium">{v}</span>;
  return v
    ? <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background text-sm" role="img" aria-label="Yes">✓</span>
    : <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-foreground/25 text-steel text-sm" role="img" aria-label="No">✕</span>;
}

export function ComparisonTable({ className = "" }: { className?: string }) {
  const [wood, steel] = steelVsWood.columns;
  return (
    <div className={className}>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">Wood-based boards compared with STELAARC steel</caption>
        <thead>
          <tr className="border-b border-foreground/20 text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-steel">
            <th scope="col" className="py-4 pr-4 font-normal"><span className="sr-only">Property</span></th>
            <th scope="col" className="py-4 px-2 md:px-6 text-center font-normal">{wood}</th>
            <th scope="col" className="py-4 px-2 md:px-6 text-center font-normal text-foreground bg-foreground/[0.05]">{steel}</th>
          </tr>
        </thead>
        <tbody>
          {steelVsWood.rows.map((r) => (
            <tr key={r.label} className="border-b border-foreground/10">
              <th scope="row" className="py-5 pr-4 text-[15px] md:text-base font-light">{r.label}</th>
              <td className="py-5 px-2 md:px-6 text-center text-sm text-foreground/70"><Mark v={r.wood} /></td>
              <td className="py-5 px-2 md:px-6 text-center text-sm bg-foreground/[0.05]"><Mark v={r.steel} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-5 text-xs text-steel">{steelVsWood.footnote}</p>
    </div>
  );
}

export function SteelVsWood() {
  return (
    <section aria-labelledby="svw-h" className={`blend-y ${wrap} py-28 md:py-40`}>
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <SectionHeading eyebrow={steelVsWood.eyebrow} lead={steelVsWood.title} accent={steelVsWood.accent} id="svw-h" size="text-4xl md:text-6xl" />
          <Reveal delay={150}><p className="mt-8 max-w-md text-lg font-light leading-relaxed text-foreground/70">{steelVsWood.text}</p></Reveal>
          <Reveal delay={220}><Link to="/why-steel" className={`${linkCta} mt-10`}>{steelVsWood.cta} <span aria-hidden>→</span></Link></Reveal>
        </div>
        <Reveal delay={120} className="md:col-span-7"><ComparisonTable /></Reveal>
      </div>
    </section>
  );
}

/* ── 1.5 Kitchen collections: card grid (concepts may use their own showcase instead) ── */
export function CollectionCard({ c, i, className = "" }: { c: Collection; i: number; className?: string }) {
  return (
    <Link to="/collections/kitchens" hash={c.slug} className={`group block ${className}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-card">
        <img src={c.image} alt={`${c.name} kitchen collection (illustrative)`} loading="lazy" decoding="async" style={{ objectPosition: c.pos }}
          className="absolute inset-0 h-full w-full object-cover scale-[1.35] transition-transform duration-[1800ms] ease-out group-hover:scale-[1.42]" />
        <span className="absolute left-4 top-4 rounded-full bg-[var(--brand-espresso-night)]/70 px-3 py-1.5 text-[10px] tracking-[0.12em] text-[var(--brand-ivory)] backdrop-blur">{c.chip}</span>
      </div>
      <div className="mt-5 flex items-baseline gap-4">
        <span className="text-[11px] tabular-nums text-steel">{pad(i + 1)}</span>
        <div>
          <h3 className="font-exp text-2xl md:text-3xl font-light transition-colors group-hover:text-steel-light">{c.name}</h3>
          <p className="mt-2 text-[15px] font-light leading-relaxed text-foreground/70">{c.short}</p>
        </div>
      </div>
    </Link>
  );
}

export function KitchenCollections() {
  return (
    <section aria-labelledby="kc-h" className={`${wrap} py-24 md:py-36`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <SectionHeading eyebrow={kitchensSection.eyebrow} lead={kitchensSection.title} accent={kitchensSection.accent} id="kc-h" size="text-4xl md:text-6xl" />
        <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/70">{kitchensSection.text}</p></Reveal>
      </div>
      <div className="mt-14 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
        {kitchenCollections.map((c, i) => <Reveal key={c.slug} delay={(i % 4) * 80}><CollectionCard c={c} i={i} /></Reveal>)}
        <Reveal delay={240} className="flex items-center justify-center border border-foreground/15 p-10 aspect-[4/5] sm:aspect-auto">
          <Link to="/collections/kitchens" className="btn-primary">{kitchensSection.cta} <span aria-hidden>→</span></Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ── 1.6 Wardrobes, vanities & credenzas ── */
export function BeyondKitchen() {
  return (
    <section aria-labelledby="bk-h" className={`${wrap} py-24 md:py-36`}>
      <SectionHeading eyebrow={beyondKitchen.eyebrow} lead={beyondKitchen.title} accent={beyondKitchen.accent} id="bk-h" size="text-4xl md:text-6xl" />
      <div className="mt-14 md:mt-20 grid md:grid-cols-3 gap-10 md:gap-6">
        {beyondKitchen.cards.map((c, i) => (
          <Reveal key={c.name} delay={i * 100}>
            <Link to={c.to} {...("hash" in c ? { hash: c.hash } : {})} className="group block">
              <div className="aspect-[4/5] overflow-hidden bg-card">
                <img src={c.image} alt={`${c.name} (illustrative)`} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1800ms] ease-out group-hover:scale-105" />
              </div>
              <h3 className="font-exp mt-6 text-3xl font-light">{c.name}</h3>
              <p className="mt-3 max-w-sm text-[15px] font-light leading-relaxed text-foreground/70">{c.text}</p>
              <span className={`${linkCta} mt-6`}>{c.link} <span aria-hidden>→</span></span>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mt-16 md:mt-20 flex flex-col sm:flex-row sm:items-center gap-4 border-y border-foreground/15 py-6 text-[15px] font-light text-foreground/75">
          <span>{beyondKitchen.strip}</span>
          <Link to="/enquire" className={`${linkCta} sm:ml-auto text-foreground`}>{beyondKitchen.stripCta} <span aria-hidden>→</span></Link>
        </p>
      </Reveal>
    </section>
  );
}

/* ── 1.7 Finishes: abstract material swatches drawn in CSS (no product photography implied) ── */
const swatches = [
  "repeating-linear-gradient(92deg, var(--brand-espresso-soft) 0 3px, var(--brand-taupe) 3px 5px, var(--brand-espresso-raised) 5px 11px, var(--brand-bronze-deep) 11px 12px)",
  "linear-gradient(135deg, var(--brand-espresso-night) 0%, var(--brand-espresso) 45%, var(--brand-champagne) 52%, var(--brand-espresso) 60%, var(--brand-espresso-deep) 100%)",
  "radial-gradient(ellipse at 30% 20%, var(--brand-ivory) 0%, transparent 45%), linear-gradient(160deg, var(--brand-limestone) 0%, var(--brand-sand-soft) 40%, var(--brand-limestone-soft) 41%, var(--brand-sand) 100%)",
  "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--brand-espresso-night) 35%, transparent) 1px, transparent 0) 0 0 / 5px 5px, linear-gradient(140deg, var(--brand-bronze-ink), var(--brand-espresso-soft))",
];

export function Finishes() {
  return (
    <section aria-labelledby="fin-h" className={`blend-y ${wrap} py-28 md:py-40`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <SectionHeading eyebrow={finishes.eyebrow} lead={finishes.title} accent={finishes.accent} id="fin-h" size="text-4xl md:text-6xl" />
        <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/70">{finishes.text}</p></Reveal>
      </div>
      <ul className="mt-14 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {finishes.families.map((f, i) => (
          <li key={f.t}>
            <Reveal delay={i * 90}>
              <div aria-hidden className="aspect-[4/3] ring-1 ring-foreground/10" style={{ background: swatches[i] }} />
              <div className="mt-6 flex items-baseline justify-between gap-4 border-b border-foreground/15 pb-4">
                <h3 className="font-exp text-3xl font-light">{f.t}</h3>
                <span className="text-[11px] uppercase tracking-[0.2em] text-steel">{f.n}</span>
              </div>
              <p className="mt-4 text-[15px] font-light leading-relaxed text-foreground/70">{f.d}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal><a href={whatsappLink(finishes.ctaMessage)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-14">{finishes.cta} <span aria-hidden className="ml-3">→</span></a></Reveal>
    </section>
  );
}

/* ── 1.8 The Stelaarc Advantage ── */
const icons: Record<AdvantageIcon, LucideIcon> = { years: Award, drop: Droplets, shield: ShieldCheck, cnc: Cog, quiet: VolumeX, sparkle: Sparkles, precision: Crosshair, panel: Layers };

export function Advantage() {
  return (
    <section aria-labelledby="adv-h" className={`${wrap} py-24 md:py-36`}>
      <SectionHeading eyebrow={advantage.eyebrow} lead={advantage.title} accent={advantage.accent} id="adv-h" size="text-4xl md:text-6xl" />
      <ul className="mt-14 md:mt-20 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-foreground/12">
        {advantage.points.map((p, i) => {
          const Icon = icons[p.icon];
          return (
            <li key={p.b} className="border-r border-b border-foreground/12">
              <Reveal delay={(i % 4) * 70} className="h-full p-5 sm:p-8 md:p-10">
                <Icon className="h-6 w-6 text-detail" strokeWidth={1.25} aria-hidden />
                <p className="mt-8 text-[15px] md:text-lg leading-snug"><strong className="font-medium">{p.b}</strong>{p.r && <span className="font-light text-foreground/70"> {p.r}</span>}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ── 1.11 FAQ ── */
export function Faq() {
  return (
    <section aria-labelledby="faq-h" className={`${wrap} py-24 md:py-36`}>
      <div className="grid md:grid-cols-12 gap-12">
        <SectionHeading eyebrow={faq.eyebrow} lead={faq.title} accent={faq.accent} id="faq-h" className="md:col-span-4" size="text-4xl md:text-6xl" />
        <div className="md:col-span-8 border-t border-foreground/15">
          {faq.items.map((f) => (
            <details key={f.q} className="group border-b border-foreground/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 md:py-7 text-lg md:text-xl font-light [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="relative h-4 w-4 shrink-0 text-steel">
                  <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                  <span className="absolute left-1/2 top-0 h-4 w-px bg-current transition-transform duration-500 group-open:rotate-90" />
                </span>
              </summary>
              <p className="pb-7 max-w-2xl text-[15px] md:text-base font-light leading-relaxed text-foreground/70">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 1.12 Brochure on WhatsApp ── opens a WhatsApp chat with the studio carrying the request. */

export function Brochure() {
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const n = String(new FormData(e.currentTarget).get("whatsapp") ?? "").trim();
    if (!isIndianMobile(n)) { setError("Please enter a 10-digit mobile number."); return; }
    setError("");
    window.open(whatsappLink(brochure.message(n)), "_blank", "noopener,noreferrer");
    setSent(true);
  };
  return (
    <section id="brochure" aria-labelledby="br-h" className={`${wrap} py-24 md:py-32 scroll-mt-24`}>
      <div className="grid md:grid-cols-12 gap-10 md:gap-12 items-end border border-foreground/15 p-8 md:p-14">
        <div className="md:col-span-6">
          <SectionHeading lead={brochure.title} accent={brochure.accent} id="br-h" size="text-4xl md:text-5xl" />
          <Reveal delay={120}><p className="mt-6 max-w-md text-base font-light leading-relaxed text-foreground/70">{brochure.text}</p></Reveal>
        </div>
        <form onSubmit={submit} noValidate className="md:col-span-6">
          <label className="block">
            <span className="text-[10px] uppercase tracking-[0.3em] text-steel">{brochure.field}</span>
            <input name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" className="field" aria-invalid={!!error} aria-describedby="br-err br-small" maxLength={16} />
          </label>
          <p id="br-err" role="alert" className="mt-2 min-h-4 text-xs text-destructive">{error}</p>
          <button type="submit" className="btn-primary mt-6">{brochure.cta} <span aria-hidden>→</span></button>
          <p id="br-small" className="mt-5 text-xs text-steel">{brochure.small}</p>
          {sent && <p role="status" className="mt-3 text-xs text-foreground/75">WhatsApp has opened with your request — press send and we'll share the brochure.</p>}
        </form>
      </div>
    </section>
  );
}

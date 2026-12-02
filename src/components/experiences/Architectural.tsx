/** 01 — Architectural Minimalism: ivory ground, light sans type, asymmetric gallery grid, hairlines. */
import { Link } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg";
import { CtaButtons, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal, jump } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, Pillars, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { closingCta, factoryStory, kitchenCollections, kitchensSection, materialStory, processSteps, studioContact } from "@/lib/content";
import { ClipReveal, pad } from "./primitives";

const wrap = "px-6 md:px-12 lg:px-20";
const label = "text-[11px] uppercase tracking-[0.28em] text-steel";

/** Grid placement per collection — composed like a plate layout, not a card grid. */
const plates = [
  { col: "md:col-span-7", ratio: "aspect-[4/5]" },
  { col: "md:col-span-4 md:col-start-9 md:mt-48", ratio: "aspect-[3/4]" },
  { col: "md:col-span-4 md:col-start-2", ratio: "aspect-[4/5]" },
  { col: "md:col-span-6 md:col-start-7 md:mt-28", ratio: "aspect-[4/3]" },
  { col: "md:col-span-4", ratio: "aspect-square" },
  { col: "md:col-span-4 md:mt-20", ratio: "aspect-square" },
  { col: "md:col-span-4 md:mt-40", ratio: "aspect-square" },
];

export function ArchitecturalSections() {
  return (
    <>
      <div className="lg:px-8"><TrustBar /></div>

      <section id="intro" aria-labelledby="arch-material" className={`${wrap} pt-28 md:pt-44 pb-28 md:pb-40`}>
        <div className="grid md:grid-cols-12 gap-y-10 md:gap-x-8 border-t border-foreground/15 pt-8">
          <Reveal className="md:col-span-3"><p className={label}>{materialStory.eyebrow}</p></Reveal>
          <div className="md:col-span-8 md:col-start-5">
            <Reveal><h2 id="arch-material" className="font-exp text-[2rem] sm:text-[2.6rem] md:text-[3.5rem] font-extralight leading-[1.1] tracking-[-0.025em]">{materialStory.title} <span className="em-accent">{materialStory.accent}</span></h2></Reveal>
            <Reveal delay={100}><p className="mt-12 max-w-2xl text-[15px] leading-[1.85] font-light text-foreground/75">{materialStory.text}</p></Reveal>
            <Reveal delay={200}><Link {...jump("steel")} className="mt-12 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] link-line">{materialStory.cta} <span aria-hidden>→</span></Link></Reveal>
          </div>
        </div>
        <Pillars className="mt-20 md:mt-28" />
      </section>

      <SteelVsWood />

      <section id="collections" aria-labelledby="arch-kitchens" className={`${wrap} py-28 md:py-44`}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-t border-foreground/15 pt-8">
          <p className={label}>{kitchensSection.eyebrow}</p>
          <Reveal><h2 id="arch-kitchens" className="font-exp text-3xl md:text-5xl font-extralight tracking-[-0.02em] md:text-right">{kitchensSection.title} <span className="em-accent">{kitchensSection.accent}</span></h2></Reveal>
        </div>
        <Reveal><p className="mt-8 max-w-md text-[15px] leading-[1.85] font-light text-foreground/70 md:ml-auto md:text-right">{kitchensSection.text}</p></Reveal>
        <div className="mt-16 md:mt-24 grid md:grid-cols-12 gap-x-8 gap-y-16 md:gap-y-24">
          {kitchenCollections.map((c, i) => {
            const p = plates[i] ?? plates[0]!;
            return (
              <Link key={c.slug} {...jump("collections")} className={`group block ${p.col}`}>
                <ClipReveal src={c.image} alt={`${c.name} kitchen collection (illustrative)`} className={p.ratio}
                  imgClassName="scale-125 transition-[transform,filter] duration-[1600ms] ease-out group-hover:scale-[1.3] saturate-[.85] group-hover:saturate-100" imgStyle={{ objectPosition: c.pos }} />
                <div className="mt-5 grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 border-b border-foreground/10 pb-5">
                  <span className="text-[11px] tabular-nums text-steel">{pad(i + 1)}</span>
                  <span>
                    <span className="block text-lg md:text-xl font-light tracking-[-0.01em]">{c.name}</span>
                    <span className="mt-2 block max-w-sm text-[13px] leading-relaxed font-light text-foreground/65">{c.short}</span>
                    <span className="mt-3 block text-[11px] uppercase tracking-[0.18em] text-steel">{c.chip}</span>
                  </span>
                  <span aria-hidden className="text-steel transition-transform duration-500 group-hover:translate-x-1">→</span>
                </div>
              </Link>
            );
          })}
        </div>
        <Reveal><Link {...jump("collections")} className="btn-primary mt-20">{kitchensSection.cta} <span aria-hidden>→</span></Link></Reveal>
      </section>

      <BeyondKitchen />
      <Finishes />
      <Advantage />

      <section id="craft" aria-labelledby="arch-method" className={`blend-y ${wrap} py-28 md:py-40`}>
        <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-8 items-end">
          <div className="md:col-span-5">
            <p className={label}>{factoryStory.eyebrow}</p>
            <Reveal><h2 id="arch-method" className="font-exp mt-10 text-4xl md:text-6xl font-extralight leading-[1.05] tracking-[-0.03em]">{factoryStory.title}<br /><span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
            <Reveal delay={120}><p className="mt-8 max-w-md text-[15px] leading-[1.85] font-light text-foreground/70">{factoryStory.text}</p></Reveal>
            <Reveal delay={180}><Link {...jump("craft")} className="mt-10 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] link-line">{factoryStory.cta} <span aria-hidden>→</span></Link></Reveal>
          </div>
          <figure className="md:col-span-6 md:col-start-7">
            <ClipReveal src={factory} alt="Precision steel fabrication in the STELAARC factory" className="aspect-[4/3]" />
            <figcaption className="mt-4 flex justify-between text-[11px] uppercase tracking-[0.24em] text-steel"><span>Fig. — Our own facility</span><span>Bengaluru</span></figcaption>
          </figure>
        </div>
        <ol className="mt-20 md:mt-28 grid sm:grid-cols-2 md:grid-cols-4 border-t border-foreground/15">
          {processSteps.map((s, i) => (
            <li key={s.n} className="border-b sm:border-b-0 md:border-r last:border-r-0 border-foreground/10 py-10 md:pr-8 md:[&:not(:first-child)]:pl-8">
              <Reveal delay={i * 100}>
                <p className="font-exp text-5xl font-extralight text-steel/70 tabular-nums">{s.n}</p>
                <h3 className="mt-8 text-lg font-normal">{s.t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed font-light text-foreground/70">{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <Faq />
      <Brochure />

      <section id="enquire" aria-labelledby="arch-cta" className={`${wrap} py-28 md:py-44`}>
        <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-8 border-t border-foreground/15 pt-8">
          <p className={`${label} md:col-span-3`}>{closingCta.eyebrow}</p>
          <div className="md:col-span-9">
            <Reveal><h2 id="arch-cta" className="font-exp text-[2.6rem] sm:text-6xl md:text-[5.5rem] font-extralight leading-[0.98] tracking-[-0.035em]">{closingCta.title} <span className="em-accent">{closingCta.accent}</span></h2></Reveal>
            <Reveal delay={100}><p className="mt-10 max-w-md text-[15px] leading-[1.85] font-light text-foreground/70">{closingCta.text}</p></Reveal>
            <Reveal delay={150}>
              <div className="mt-12 flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12">
                <CtaButtons />
                <p className="text-[13px] leading-relaxed text-foreground/70">
                  <a href={`tel:${studioContact.tel}`} className="link-line">{studioContact.phone}</a><span className="mx-3 text-steel">/</span>
                  <a href={`mailto:${studioContact.email}`} className="link-line">{studioContact.email}</a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

export function ArchitecturalFooter() {
  return (
    <footer id="studio" className={`exp-architectural bg-background text-foreground ${wrap} pt-20 pb-10 border-t border-foreground/15`}>
      <FooterLine className="font-exp text-3xl md:text-5xl font-extralight tracking-[-0.02em] leading-tight" />
      <div className="mt-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4"><FullLogo tone="light" className="h-14 w-auto" /></div>
        <FooterColumns className="md:col-span-8 grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr]" label={label} listCls="mt-6 space-y-2.5 text-[14px] font-light" textCls="mt-6 text-[14px] font-light leading-[1.9] text-foreground/70" />
      </div>
      <FooterBottom className="mt-20 pt-6 border-t border-foreground/10 flex flex-col md:flex-row flex-wrap justify-between gap-3 text-[11px] tracking-[0.18em] text-steel" />
    </footer>
  );
}

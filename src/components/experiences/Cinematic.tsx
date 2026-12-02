/** 02 — Dark Cinematic Luxury: near-black ground, full-bleed stacked "reel", serif drama, slow reveals. */
import { Link } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg";
import commercial from "@/assets/commercial.jpg";
import { CtaButtons, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal, SectionHeading, jump } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, Pillars, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { closingCta, factoryStory, kitchenCollections, kitchensSection, materialStory, processSteps } from "@/lib/content";
import { ClipReveal, Parallax, pad } from "./primitives";

const reel = kitchenCollections.slice(0, 4);
const more = kitchenCollections.slice(4);

export function CinematicSections() {
  return (
    <>
      <div className="pt-4"><TrustBar /></div>

      <section id="intro" aria-labelledby="cin-material" className="relative px-6 md:px-12 py-32 md:py-48 overflow-hidden">
        <div className="text-center">
          <Reveal><p className="eyebrow justify-center"><span className="h-px w-10 bg-steel" />{materialStory.eyebrow}<span className="h-px w-10 bg-steel" /></p></Reveal>
          <Reveal delay={120}>
            <h2 id="cin-material" className="font-exp mx-auto mt-12 max-w-6xl text-[2.6rem] sm:text-6xl md:text-[5.4vw] font-light leading-[1.02] tracking-[-0.01em]">
              {materialStory.title} <span className="em-accent">{materialStory.accent}</span>
            </h2>
          </Reveal>
          <Reveal delay={200}><p className="mx-auto mt-10 max-w-2xl text-lg font-light leading-relaxed text-foreground/70">{materialStory.text}</p></Reveal>
          <Reveal delay={260}><Link {...jump("steel")} className="mt-12 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-steel-light link-line">{materialStory.cta} <span aria-hidden>→</span></Link></Reveal>
        </div>
        <Pillars className="mt-20 md:mt-28" />
      </section>

      <SteelVsWood />

      <section id="collections" aria-labelledby="cin-kitchens" className="px-6 md:px-12 pt-28 md:pt-40 pb-16 md:pb-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <SectionHeading eyebrow={kitchensSection.eyebrow} lead={kitchensSection.title} accent={kitchensSection.accent} id="cin-kitchens" size="text-5xl md:text-7xl" />
          <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/70">{kitchensSection.text}</p></Reveal>
        </div>
      </section>

      {/* Reel: each collection is a full-screen frame that slides over the last (pure CSS sticky). */}
      <section aria-label="Kitchen collections" className="relative">
        {reel.map((c, i) => (
          <article key={c.slug} className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden bg-background shadow-[0_-30px_80px_-10px_var(--shadow)]">
            <Parallax src={c.image} alt={`${c.name} kitchen collection (illustrative)`} className="absolute inset-0" drift={50} zoom={1.3} imgClassName="brightness-[.9] saturate-[.9]" imgStyle={{ objectPosition: c.pos }} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-transparent" />
            {i === 0 && <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />}
            <div className="relative z-10 flex h-full flex-col justify-between px-6 md:px-12 pt-28 pb-14 md:pb-20">
              <div className="flex justify-between text-[10px] uppercase tracking-[0.4em] text-steel">
                <span>{kitchensSection.eyebrow}</span><span className="tabular-nums">{pad(i + 1)} / {pad(kitchenCollections.length)}</span>
              </div>
              <div className="grid md:grid-cols-12 gap-8 items-end">
                <h3 className="md:col-span-8 font-exp text-[15vw] md:text-[8vw] font-light leading-[0.88] tracking-[-0.02em]">{c.name}</h3>
                <div className="md:col-span-4 md:pb-4">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-steel-light">{c.chip}</p>
                  <p className="mt-4 max-w-sm font-exp text-2xl md:text-3xl font-light italic leading-snug text-foreground/90">{c.short}</p>
                  <Link {...jump("collections")} className="mt-8 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line">Explore {c.name} <span aria-hidden>→</span></Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section aria-label="More kitchen collections" className="relative z-10 grid md:grid-cols-3 gap-px bg-steel/15">
        {more.map((c, i) => (
          <Link key={c.slug} {...jump("collections")} className="group relative block aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-background">
            <img src={c.image} alt={`${c.name} kitchen collection (illustrative)`} loading="lazy" decoding="async" style={{ objectPosition: c.pos }} className="absolute inset-0 h-full w-full object-cover scale-125 brightness-[.55] saturate-[.8] transition-all duration-[1800ms] ease-out group-hover:scale-[1.3] group-hover:brightness-[.8]" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
              <span className="text-[10px] tabular-nums tracking-[0.4em] text-steel">{pad(i + reel.length + 1)} · {c.chip}</span>
              <h3 className="font-exp mt-3 text-4xl md:text-5xl font-light transition-transform duration-700 group-hover:-translate-y-1">{c.name}</h3>
              <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-foreground/75">{c.short}</p>
            </div>
          </Link>
        ))}
      </section>
      <div className="px-6 md:px-12 pt-14 text-center">
        <Link {...jump("collections")} className="btn-ghost">{kitchensSection.cta} <span aria-hidden className="ml-3">→</span></Link>
      </div>

      <BeyondKitchen />
      <Finishes />
      <Advantage />

      <section id="craft" aria-labelledby="cin-craft" className="relative blend-y px-6 md:px-12 py-32 md:py-48">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-5 md:sticky md:top-28 self-start">
            <Reveal><p className="eyebrow">{factoryStory.eyebrow}</p></Reveal>
            <Reveal delay={100}><h2 id="cin-craft" className="font-exp mt-8 text-5xl md:text-7xl font-light leading-[1]">{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
            <Reveal delay={200}><p className="mt-8 max-w-md text-lg font-light leading-relaxed text-foreground/70">{factoryStory.text}</p></Reveal>
            <Reveal delay={300}><Link {...jump("craft")} className="mt-10 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line">{factoryStory.cta} <span aria-hidden>→</span></Link></Reveal>
          </div>
          <div className="md:col-span-7">
            <ClipReveal src={factory} alt="Precision steel fabrication in the STELAARC factory" className="aspect-[16/10]" imgClassName="brightness-90" />
            <ol className="mt-16">
              {processSteps.map((s, i) => (
                <li key={s.n} className="group border-t border-steel/20 py-8 md:py-10">
                  <Reveal delay={i * 80} className="grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr_1.3fr] gap-x-6 gap-y-3 items-baseline">
                    <span className="text-xs tabular-nums text-steel">{s.n}</span>
                    <h3 className="font-exp text-4xl md:text-5xl font-light transition-all duration-700 group-hover:italic group-hover:text-steel-light">{s.t}</h3>
                    <p className="col-start-2 md:col-start-3 text-foreground/65 font-light leading-relaxed">{s.d}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Faq />
      <Brochure />

      <section id="enquire" aria-labelledby="cin-cta" className="relative min-h-[90svh] flex items-center justify-center overflow-hidden text-center">
        <Parallax src={commercial} alt="" className="absolute inset-0" drift={70} zoom={1.2} imgClassName="brightness-[.35] saturate-[.7]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <div className="relative z-10 px-6 py-32">
          <Reveal><p className="eyebrow justify-center">{closingCta.eyebrow}</p></Reveal>
          <Reveal delay={120}><h2 id="cin-cta" className="font-exp mt-10 text-[13vw] md:text-[7.5vw] font-light leading-[0.9]">{closingCta.title}<br /><span className="em-accent">{closingCta.accent}</span></h2></Reveal>
          <Reveal delay={200}><p className="mx-auto mt-10 max-w-md text-lg font-light text-foreground/75">{closingCta.text}</p></Reveal>
          <Reveal delay={260}><CtaButtons className="mt-12 justify-center" /></Reveal>
        </div>
      </section>
    </>
  );
}

export function CinematicFooter() {
  return (
    <footer id="studio" className="exp-cinematic bg-background text-foreground border-t border-steel/15 px-6 md:px-12 pt-24 pb-10">
      <FooterLine className="font-exp text-4xl md:text-6xl font-light leading-none" />
      <div className="mt-20 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4"><FullLogo tone="dark" className="h-20 w-auto" /></div>
        <FooterColumns className="md:col-span-8 grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr]" />
      </div>
      <FooterBottom />
    </footer>
  );
}

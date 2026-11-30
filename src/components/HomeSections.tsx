import { Link } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg";
import { CtaBand, Reveal, jump } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, KitchenCollections, MaterialSection, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { factoryStory, processSteps } from "@/lib/content";

/** Baseline homepage body (copy deck 1.2–1.13), shown under any concept hero in "hero only" mode. */
export function HomeSections() {
  return (
    <>
      <TrustBar />
      <MaterialSection />
      <SteelVsWood />
      <KitchenCollections />
      <BeyondKitchen />
      <Finishes />
      <Advantage />
      <CraftSection />
      <Faq />
      <Brochure />
      <CtaBand />
    </>
  );
}

/** 1.9 Craft — dark island with the four process steps. */
export function CraftSection() {
  return (
    <section id="craft" aria-labelledby="craft-h" className="dark relative blend-y text-foreground py-28 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6 overflow-hidden aspect-[5/4]"><img src={factory} alt="Precision steel fabrication in the STELAARC factory" loading="lazy" width={1280} height={1024} className="h-full w-full object-cover" /></div>
        <div className="md:col-span-6">
          <Reveal><p className="eyebrow">{factoryStory.eyebrow}</p></Reveal>
          <Reveal delay={100}><h2 id="craft-h" className="font-display mt-8 text-4xl md:text-6xl leading-[1.05]">{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
          <Reveal delay={200}><p className="mt-8 text-lg font-light text-foreground/70 leading-relaxed">{factoryStory.text}</p></Reveal>
          <Reveal delay={300}><Link {...jump("craft")} className="mt-10 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line">{factoryStory.cta} <span aria-hidden>→</span></Link></Reveal>
        </div>
      </div>
      <ProcessGrid className="mt-20 md:mt-28" />
    </section>
  );
}

/** The four process steps in a ruled row (home + Craft page). */
export function ProcessGrid({ className = "" }: { className?: string }) {
  return (
    <ol className={`grid sm:grid-cols-2 md:grid-cols-4 border-t border-steel/25 ${className}`}>
      {processSteps.map((s, i) => (
        <li key={s.n} className="group border-b md:border-b-0 sm:odd:border-r md:border-r md:last:border-r-0 border-steel/25 py-10 sm:px-6 md:px-8 md:first:pl-0">
          <Reveal delay={i * 120}>
            <p className="text-xs text-steel tabular-nums">{s.n}</p>
            <h3 className="font-display mt-8 text-4xl md:text-5xl transition-all duration-700 group-hover:italic">{s.t}</h3>
            <p className="mt-5 text-foreground/70 font-light leading-relaxed">{s.d}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

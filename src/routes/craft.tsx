import { createFileRoute, Link } from "@tanstack/react-router";
import factory from "@/assets/factory.jpg";
import hero from "@/assets/hero.jpg";
import { CtaBand, PageHero, Reveal, meta } from "@/components/site";
import { ProcessGrid } from "@/components/HomeSections";
import { craftPage } from "@/lib/content";

export const Route = createFileRoute("/craft")({
  head: () => ({ meta: meta("Craft — How STELAARC Builds Steel Interiors", "CNC-fabricated, heavy-duty and made in-house. See how STELAARC designs, manufactures and installs steel interiors.") }),
  component: Craft,
});

function Craft() {
  const { hero: h, factory: f, points } = craftPage;
  return (
    <main>
      <PageHero eyebrow={h.eyebrow} title={h.title} accent={h.accent} intro={h.intro} image={factory} />
      <section aria-label="The process" className="px-6 md:px-12 py-28 md:py-40">
        <Reveal><p className="eyebrow">The process</p></Reveal>
        <ProcessGrid className="mt-14" />
      </section>
      <section aria-labelledby="craft-factory" className="dark blend-y text-foreground px-6 md:px-12 py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <Reveal><p className="eyebrow">{f.eyebrow}</p></Reveal>
            <Reveal delay={100}><h2 id="craft-factory" className="font-display mt-8 text-4xl md:text-6xl leading-[1.05]">{f.title} <span className="em-accent">{f.accent}</span></h2></Reveal>
            <Reveal delay={200}><p className="mt-8 text-lg font-light text-foreground/70 leading-relaxed">{f.text}</p></Reveal>
          </div>
          <div className="md:col-span-6 overflow-hidden aspect-[5/4]"><img src={hero} alt="Steel kitchen interior (illustrative)" loading="lazy" className="h-full w-full object-cover" /></div>
        </div>
      </section>
      <section aria-label="What our factory means for you" className="px-6 md:px-12 py-28 md:py-40 grid md:grid-cols-3 gap-12">
        {points.map(({ t, d }, i) => (
          <Reveal key={t} delay={i * 100}><div className="border-t border-steel/25 pt-8"><h3 className="font-display text-3xl">{t}</h3><p className="mt-4 text-foreground/70 font-light leading-relaxed">{d}</p></div></Reveal>
        ))}
      </section>
      <div className="text-center"><Link to="/collections" className="text-[11px] uppercase tracking-[0.3em] link-line">Explore the collections →</Link></div>
      <CtaBand />
    </main>
  );
}

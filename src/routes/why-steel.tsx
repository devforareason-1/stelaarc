import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import factory from "@/assets/factory.jpg";
import { CtaBand, PageHero, Reveal, SectionHeading, meta } from "@/components/site";
import { ComparisonTable, Pillars } from "@/components/home/blocks";
import { steelVsWood, whySteelPage } from "@/lib/content";

export const Route = createFileRoute("/why-steel")({
  head: () => ({ meta: meta("Steel vs Plywood Kitchens — Why STELAARC Builds in Steel", "Waterproof, termite-proof and food-grade. Compare stainless steel with plywood, MDF and WPC for kitchens and wardrobes.") }),
  component: WhySteel,
});

function WhySteel() {
  const { hero: h, foodGrade, sustainability, grades, cta } = whySteelPage;
  return (
    <main>
      <PageHero eyebrow={h.eyebrow} title={h.title} accent={h.accent} intro={h.intro} image={hero} />

      <section aria-labelledby="ws-food" className="px-6 md:px-12 py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-10">
          <SectionHeading eyebrow={foodGrade.eyebrow} lead={foodGrade.title} accent={foodGrade.accent} id="ws-food" className="md:col-span-6" size="text-4xl md:text-6xl" />
          <Reveal delay={150} className="md:col-span-5 md:col-start-8 md:pt-16"><p className="text-lg font-light leading-relaxed text-foreground/75">{foodGrade.text}</p></Reveal>
        </div>
        <Pillars className="mt-16 md:mt-24" />
      </section>

      <section aria-labelledby="ws-compare" className="blend-y px-6 md:px-12 py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <SectionHeading eyebrow="Steel vs wood" lead={steelVsWood.title} accent={steelVsWood.accent} id="ws-compare" size="text-4xl md:text-6xl" />
            <Reveal delay={150}><p className="mt-8 text-lg font-light leading-relaxed text-foreground/70">{steelVsWood.text}</p></Reveal>
          </div>
          <Reveal delay={100} className="md:col-span-8"><ComparisonTable /></Reveal>
        </div>
      </section>

      <section aria-labelledby="ws-sustain" className="dark blend-y text-foreground px-6 md:px-12 py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 overflow-hidden aspect-[5/4]"><img src={factory} alt="Steel sheet being fabricated" loading="lazy" className="h-full w-full object-cover" /></div>
          <div className="md:col-span-6">
            <SectionHeading eyebrow={sustainability.eyebrow} lead={sustainability.title} accent={sustainability.accent} id="ws-sustain" size="text-4xl md:text-6xl" />
            <Reveal delay={150}><p className="mt-8 text-lg font-light leading-relaxed text-foreground/75">{sustainability.text}</p></Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="ws-grades" className="px-6 md:px-12 py-28 md:py-40">
        <Reveal><h2 id="ws-grades" className="font-display text-4xl md:text-6xl font-light">{grades.eyebrow}</h2></Reveal>
        <Reveal delay={120}>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <caption className="sr-only">SS304 stainless steel compared with galvanised steel</caption>
              <thead>
                <tr className="border-b border-foreground/20 text-[11px] uppercase tracking-[0.2em] text-steel">
                  <th scope="col" className="py-4 pr-6 font-normal"><span className="sr-only">Property</span></th>
                  {grades.columns.map((c) => <th key={c} scope="col" className="py-4 px-4 md:px-6 font-normal text-foreground">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {grades.rows.map(([k, a, b]) => (
                  <tr key={k} className="border-b border-foreground/10">
                    <th scope="row" className="py-5 pr-6 text-[11px] uppercase tracking-[0.2em] font-normal text-steel">{k}</th>
                    <td className="py-5 px-4 md:px-6 text-base font-light">{a}</td>
                    <td className="py-5 px-4 md:px-6 text-base font-light">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal>
          <p className="mt-16 flex flex-col sm:flex-row sm:items-center gap-6 border-y border-foreground/15 py-8 font-display text-3xl md:text-4xl">
            {cta.lead}
            <Link to="/enquire" className="btn-primary font-sans sm:ml-auto self-start sm:self-auto">{cta.button} <span aria-hidden>→</span></Link>
          </p>
        </Reveal>
      </section>

      <CtaBand />
    </main>
  );
}

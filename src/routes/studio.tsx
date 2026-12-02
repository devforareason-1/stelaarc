import { createFileRoute, Link } from "@tanstack/react-router";
import wardrobe from "@/assets/wardrobe.jpg";
import storage from "@/assets/storage.jpg";
import { CtaBand, PageHero, Reveal, meta } from "@/components/site";
import { studioPage } from "@/lib/content";

export const Route = createFileRoute("/studio")({
  head: () => ({ meta: meta("Studio — STELAARC | Steel Interiors, Bengaluru", "STELAARC brings 20+ years of precision metal fabrication into your home — steel modular kitchens, wardrobes and vanities, designed and made in Bengaluru.") }),
  component: Studio,
});

function Studio() {
  const { hero, belief, values, audiences } = studioPage;
  return (
    <main>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} accent={hero.accent} intro={hero.intro} image={wardrobe} />
      <section className="px-6 md:px-12 py-28 md:py-40 grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-3"><p className="eyebrow">{belief.eyebrow}</p></Reveal>
        <div className="md:col-span-9 space-y-10">
          <Reveal><h2 className="font-display text-4xl md:text-6xl leading-[1.05]">{belief.title} <span className="em-accent">{belief.accent}</span></h2></Reveal>
          <Reveal delay={150}><p className="max-w-3xl text-lg md:text-xl font-light text-foreground/75 leading-relaxed">{belief.text}</p></Reveal>
        </div>
      </section>
      <section className="px-6 md:px-12 pb-28 md:pb-40">
        <Reveal><p className="eyebrow">What guides us</p></Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-px bg-steel/20 border border-steel/20">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 100} className="bg-background p-10 md:p-14 h-full">
              <p className="text-xs text-steel">{v.n}</p>
              <h3 className="font-display mt-6 text-3xl md:text-4xl">{v.t}</h3>
              <p className="mt-4 text-foreground/70 font-light leading-relaxed max-w-md">{v.d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="dark blend-y text-foreground px-6 md:px-12 py-28 md:py-40">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 overflow-hidden aspect-[4/5]"><img src={storage} alt="Handleless swing-door storage wall (illustrative)" loading="lazy" width={1024} height={1280} className="h-full w-full object-cover" /></div>
          <div className="md:col-span-7">
            <Reveal><p className="eyebrow">Who we work with</p></Reveal>
            <div className="mt-10 divide-y divide-steel/20 border-y border-steel/20">
              {audiences.map((a, i) => (
                <Reveal key={a.title} delay={i * 100}><div className="py-8"><h3 className="font-display text-3xl md:text-4xl">{a.title}</h3><p className="mt-3 text-foreground/70 font-light max-w-lg">{a.text}</p></div></Reveal>
              ))}
            </div>
            <Reveal delay={300}><Link to="/collections" className="mt-10 inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] link-line">Explore the collections <span aria-hidden>→</span></Link></Reveal>
          </div>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}

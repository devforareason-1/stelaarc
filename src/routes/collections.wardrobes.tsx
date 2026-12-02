import { createFileRoute, Link } from "@tanstack/react-router";
import wardrobe from "@/assets/wardrobe.jpg";
import { CtaBand, PageHero, Reveal, meta } from "@/components/site";
import { CollectionRow, CollectionsNav, enquireLink } from "@/components/collections";
import { wardrobesPage } from "@/lib/content";

export const Route = createFileRoute("/collections/wardrobes")({
  head: () => ({ meta: meta("Steel Wardrobes in Bengaluru — Stellarmoire by STELAARC", "Sliding, swing-door and walk-in steel wardrobes — termite-proof, damp-proof and finished to match your interior.") }),
  component: Wardrobes,
});

function Wardrobes() {
  const { hero, series, strip } = wardrobesPage;
  return (
    <main>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} accent={hero.accent} intro={hero.intro} image={wardrobe} />
      <CollectionsNav />
      <div className="px-6 md:px-12 py-20 md:py-32 space-y-28 md:space-y-40">
        {series.map((s, i) => (
          <CollectionRow key={s.slug} id={s.slug} index={i} total={series.length} image={s.image} pos={s.pos} alt={`${s.name} wardrobe (illustrative)`} flip={i % 2 === 1}>
            <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-steel">{s.type}</p>
            <h2 className="font-display mt-3 text-5xl md:text-6xl leading-[1]">{s.name}</h2>
            <p className="font-display mt-5 text-2xl md:text-3xl leading-snug em-accent">{s.line}</p>
            <p className="mt-6 text-lg font-light text-foreground/75 leading-relaxed">{s.body}</p>
            <Link to="/enquire" search={{ interest: "Wardrobe", collection: s.enquiry }} className={enquireLink}>{s.cta} <span aria-hidden>→</span></Link>
          </CollectionRow>
        ))}
      </div>
      <section aria-label={strip.label} className="blend-y px-6 md:px-12 py-20 md:py-28">
        <Reveal><p className="eyebrow">{strip.label}</p></Reveal>
        <ul className="mt-10 grid grid-cols-2 md:grid-cols-4 border-t border-l border-foreground/15">
          {strip.points.map((p, i) => (
            <li key={p} className="border-r border-b border-foreground/15">
              <Reveal delay={i * 80} className="p-6 md:p-10 font-display text-2xl md:text-3xl leading-tight">{p}</Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </main>
  );
}

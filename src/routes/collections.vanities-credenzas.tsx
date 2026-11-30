import { createFileRoute, Link } from "@tanstack/react-router";
import vanity from "@/assets/vanity.jpg";
import { CtaBand, PageHero, meta } from "@/components/site";
import { CollectionRow, CollectionsNav, Specs, enquireLink } from "@/components/collections";
import { vanitiesPage } from "@/lib/content";

export const Route = createFileRoute("/collections/vanities-credenzas")({
  head: () => ({ meta: meta("Steel Bathroom Vanities & Dining Credenzas — STELAARC", "StelaAqua bathroom vanities and StelaGrand dining credenzas in rust-proof steel — built for humidity, designed for display.") }),
  component: Vanities,
});

function Vanities() {
  const { hero, aqua, grand } = vanitiesPage;
  return (
    <main>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} accent={hero.accent} image={vanity} />
      <CollectionsNav />
      <div className="px-6 md:px-12 py-20 md:py-32 space-y-28 md:space-y-40">
        <CollectionRow id={aqua.slug} index={0} total={2} image={aqua.image} alt="StelaAqua bathroom vanity (illustrative)" flip={false}>
          <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-steel">{aqua.kind}</p>
          <h2 className="font-display mt-3 text-5xl md:text-6xl leading-[1]">{aqua.name}</h2>
          <p className="font-display mt-5 text-2xl md:text-3xl leading-snug">{aqua.line.lead} <span className="em-accent">{aqua.line.accent}</span></p>
          <p className="mt-6 text-lg font-light text-foreground/75 leading-relaxed">{aqua.body}</p>
          <Specs rows={aqua.points} />
          <Link to="/enquire" search={{ interest: "Bath Vanity", collection: aqua.name }} className={enquireLink}>{aqua.cta} <span aria-hidden>→</span></Link>
        </CollectionRow>
        <CollectionRow id={grand.slug} index={1} total={2} image={grand.image} alt="StelaGrand dining credenza (illustrative)" flip>
          <p className="mt-4 text-[10px] uppercase tracking-[0.3em] text-steel">{grand.kind}</p>
          <h2 className="font-display mt-3 text-5xl md:text-6xl leading-[1]">{grand.name}</h2>
          <p className="font-display mt-5 text-2xl md:text-3xl leading-snug">{grand.line.lead} <span className="em-accent">{grand.line.accent}</span></p>
          <p className="mt-6 text-lg font-light text-foreground/75 leading-relaxed">{grand.body}</p>
          <Link to="/enquire" search={{ interest: "Dining Credenza", collection: grand.name }} className={enquireLink}>{grand.cta} <span aria-hidden>→</span></Link>
        </CollectionRow>
      </div>
      <CtaBand />
    </main>
  );
}

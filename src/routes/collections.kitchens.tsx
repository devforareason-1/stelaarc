import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import hero from "@/assets/hero.jpg";
import { CtaBand, PageHero, meta } from "@/components/site";
import { CollectionRow, CollectionsNav, Specs, enquireLink } from "@/components/collections";
import { collectionFilters, kitchenCollections, kitchensPage } from "@/lib/content";

export const Route = createFileRoute("/collections/kitchens")({
  head: () => ({ meta: meta("Steel Modular Kitchens in Bengaluru — STELAARC Collections", "Seven steel modular kitchen collections in SS304 and galvanised steel, finished in porcelain, lacquered glass, wood, PU and more.") }),
  component: Kitchens,
});

type Filter = (typeof collectionFilters)[number];

function Kitchens() {
  const { hero: h } = kitchensPage;
  const [filter, setFilter] = useState<Filter>("All");
  const shown = kitchenCollections.filter((c) => filter === "All" || c.filters.includes(filter));
  return (
    <main>
      <PageHero eyebrow={h.eyebrow} title={h.title} accent={h.accent} intro={h.intro} image={hero} />
      <CollectionsNav>
        <div role="group" aria-label="Filter by finish" className="flex gap-2 overflow-x-auto px-6 md:px-12 pb-4 [scrollbar-width:none]">
          {collectionFilters.map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`shrink-0 rounded-full border px-4 py-2 text-[11px] tracking-[0.12em] transition-colors duration-300 ${filter === f ? "bg-foreground text-background border-foreground" : "border-steel/30 text-foreground/75 hover:border-foreground/60"}`}>
              {f}
            </button>
          ))}
        </div>
      </CollectionsNav>
      <p className="sr-only" aria-live="polite">{`Showing ${shown.length} of ${kitchenCollections.length} collections.`}</p>
      <div className="px-6 md:px-12 py-20 md:py-32 space-y-28 md:space-y-40">
        {shown.map((c, i) => (
          <CollectionRow key={c.slug} id={c.slug} index={kitchenCollections.indexOf(c)} total={kitchenCollections.length} image={c.image} pos={c.pos} alt={`${c.name} kitchen (illustrative)`} flip={i % 2 === 1}>
            <h2 className="font-display mt-4 text-5xl md:text-6xl leading-[1]">{c.name}</h2>
            <p className="font-display mt-5 text-2xl md:text-3xl leading-snug">{c.line.lead} <span className="em-accent">{c.line.accent}</span></p>
            <p className="mt-6 text-lg font-light text-foreground/75 leading-relaxed">{c.body}</p>
            <Specs rows={c.specs} />
            <Link to="/enquire" search={{ interest: "Modular Kitchen", collection: c.name }} className={enquireLink}>Enquire about {c.name} <span aria-hidden>→</span></Link>
          </CollectionRow>
        ))}
      </div>
      <CtaBand />
    </main>
  );
}

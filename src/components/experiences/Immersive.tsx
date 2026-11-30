/** 04 — Immersive Material (Warm Material Elegance): limestone + sand grounds, espresso-framed photography, champagne-bronze details, layered parallax, tactile gallery, scrollytelling. */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import hero from "@/assets/hero.jpg";
import factory from "@/assets/factory.jpg";
import wardrobe from "@/assets/wardrobe.jpg";
import vanity from "@/assets/vanity.jpg";
import storage from "@/assets/storage.jpg";
import { CtaButtons, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal, jump } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, Pillars, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { closingCta, factoryStory, kitchenCollections, kitchensSection, materialStory, processSteps } from "@/lib/content";
import { ClipReveal, Parallax, pad } from "./primitives";

const wrap = "px-5 md:px-12";
const tag = "text-[10px] uppercase tracking-[0.38em] text-exp-accent";

const stepImages = [storage, wardrobe, factory, hero];

export function ImmersiveSections() {
  return (
    <>
      <TrustBar />

      <section id="intro" aria-labelledby="im-material" className={`relative ${wrap} pt-28 md:pt-40 pb-24 md:pb-36 overflow-hidden`}>
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="relative md:col-span-6 md:col-start-7 md:order-2">
            <Parallax src={hero} alt="Steel kitchen with a stone-finished island (illustrative)" className="aspect-[4/5] rounded-[28px]" drift={-50} zoom={1.18} imgStyle={{ objectPosition: "62% 70%" }} />
            <div className="absolute -bottom-10 -left-4 md:-left-24 w-[46%] md:w-[42%] rounded-[22px] overflow-hidden ring-1 ring-foreground/10 shadow-[0_40px_80px_-30px_var(--shadow)]">
              <Parallax src={vanity} alt="" className="aspect-square" drift={40} zoom={1.6} imgStyle={{ objectPosition: "65% 55%" }} />
            </div>
          </div>
          <div className="md:col-span-5 md:order-1 relative z-10 pt-10 md:pt-0">
            <Reveal><p className={tag}>{materialStory.eyebrow}</p></Reveal>
            <Reveal delay={100}><h2 id="im-material" className="font-exp mt-8 text-5xl md:text-7xl font-light leading-[0.95]">{materialStory.title}<br /><span className="em-accent">{materialStory.accent}</span></h2></Reveal>
            <Reveal delay={200}><p className="mt-8 max-w-md text-base md:text-lg font-light leading-relaxed text-foreground/75">{materialStory.text}</p></Reveal>
            <Reveal delay={300}><Link {...jump("steel")} className="btn-ghost mt-10">{materialStory.cta} <span aria-hidden className="ml-3">→</span></Link></Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Four pillars of steel" className={`${wrap} pb-24 md:pb-36`}>
        <Pillars className="rounded-[24px] overflow-hidden" />
      </section>

      <SteelVsWood />
      <Gallery />
      <BeyondKitchen />
      <Finishes />
      <Advantage />
      <Process />
      <Faq />
      <Brochure />

      <section id="enquire" aria-labelledby="im-cta" className={`${wrap} py-24 md:py-36`}>
        <div className="dark relative overflow-hidden rounded-[32px] min-h-[75svh] flex items-end bg-background text-foreground">
          <Parallax src={hero} alt="" className="absolute inset-0" drift={60} zoom={1.2} imgClassName="brightness-[.5] saturate-[.85]" />
          <div className="absolute inset-0 bg-gradient-to-tr from-background/90 via-background/40 to-transparent" />
          <div className="relative z-10 p-7 md:p-16 max-w-3xl">
            <Reveal><p className={tag}>{closingCta.eyebrow}</p></Reveal>
            <Reveal delay={120}><h2 id="im-cta" className="font-exp mt-6 text-5xl md:text-8xl font-light leading-[0.92]">{closingCta.title} <span className="em-accent">{closingCta.accent}</span></h2></Reveal>
            <Reveal delay={180}><p className="mt-8 max-w-md text-lg font-light text-foreground/75">{closingCta.text}</p></Reveal>
            <Reveal delay={240}><CtaButtons className="mt-12" /></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

/** Native horizontal scroll with snap — swipe on touch, buttons/keys on desktop, no scroll hijacking. */
function Gallery() {
  const track = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current; if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };
  return (
    <section id="collections" aria-labelledby="im-spaces" className="pb-24 md:pb-36">
      <div className={`${wrap} flex items-end justify-between gap-6`}>
        <div>
          <p className={tag}>{kitchensSection.eyebrow}</p>
          <h2 id="im-spaces" className="font-exp mt-5 text-5xl md:text-7xl font-light leading-none">{kitchensSection.title} <span className="em-accent">{kitchensSection.accent}</span></h2>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-foreground/75">{kitchensSection.text}</p>
        </div>
        <div className="hidden md:flex gap-3">
          {([-1, 1] as const).map((d) => (
            <button key={d} type="button" onClick={() => scroll(d)} aria-label={d < 0 ? "Previous collections" : "Next collections"}
              className="h-12 w-12 rounded-full border border-foreground/40 grid place-items-center transition-colors hover:bg-foreground hover:text-background">
              <span aria-hidden>{d < 0 ? "←" : "→"}</span>
            </button>
          ))}
        </div>
      </div>
      <ul ref={track} tabIndex={0} aria-label="Kitchen collections — scroll horizontally"
        className="mt-12 flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-5 md:scroll-px-12 px-5 md:px-12 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-none">
        {kitchenCollections.map((c, i) => (
          <li key={c.slug} className="snap-start shrink-0 w-[80vw] sm:w-[46vw] lg:w-[30vw]">
            <Link {...jump("collections")} className="dark group relative block aspect-[3/4] overflow-hidden rounded-[24px] ring-1 ring-foreground/10 bg-background text-foreground">
              <img src={c.image} alt={`${c.name} kitchen collection (illustrative)`} loading="lazy" decoding="async" style={{ objectPosition: c.pos }} className="absolute inset-0 h-full w-full object-cover scale-125 transition-transform duration-[1800ms] ease-out group-hover:scale-[1.32]" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <span className="text-[10px] tabular-nums tracking-[0.3em] text-exp-accent">{pad(i + 1)} · {c.chip}</span>
                <h3 className="font-exp mt-2 text-3xl md:text-4xl font-light">{c.name}</h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-foreground/70 lg:max-h-0 lg:opacity-0 overflow-hidden transition-all duration-700 group-hover:max-h-40 group-hover:opacity-100 group-focus-visible:max-h-40 group-focus-visible:opacity-100">{c.short}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`${wrap} mt-10`}><Link {...jump("collections")} className="btn-primary">{kitchensSection.cta} <span aria-hidden>→</span></Link></div>
    </section>
  );
}

/** Scrollytelling: the frame on the left crossfades to the step currently in the middle of the viewport. */
function Process() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["i"]));
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="craft" aria-labelledby="im-process" className="blend-y py-24 md:py-36">
      <div className={`${wrap} grid md:grid-cols-2 gap-10 md:gap-20`}>
        <div className="hidden md:block">
          <div className="dark sticky top-24 h-[calc(100svh-8rem)] overflow-hidden rounded-[28px] bg-background">
            {stepImages.map((src, i) => (
              <img key={i} src={src} alt="" loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${active === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex gap-2" aria-hidden>
              {processSteps.map((s, i) => <span key={s.n} className={`h-px flex-1 transition-colors duration-700 ${i <= active ? "bg-exp-accent" : "bg-foreground/25"}`} />)}
            </div>
          </div>
        </div>
        <div>
          <p className={tag}>{factoryStory.eyebrow}</p>
          <h2 id="im-process" className="font-exp mt-6 text-5xl md:text-7xl font-light leading-[0.95]">{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2>
          <p className="mt-8 max-w-md text-base md:text-lg font-light leading-relaxed text-foreground/75">{factoryStory.text}</p>
          <ol className="mt-10 md:mt-0">
            {processSteps.map((s, i) => (
              <li key={s.n} data-i={i} ref={(el) => { steps.current[i] = el; }} className="md:min-h-[70svh] flex flex-col justify-center py-10 md:py-0">
                <ClipReveal src={stepImages[i] ?? hero} alt="" className="md:hidden mb-8 aspect-[4/3] rounded-[20px]" />
                <span className={`font-exp text-7xl md:text-8xl font-light transition-colors duration-700 ${active === i ? "text-exp-accent" : "text-foreground/25"}`}>{s.n}</span>
                <h3 className="mt-4 text-2xl md:text-3xl font-light">{s.t}</h3>
                <p className="mt-4 max-w-md text-base md:text-lg font-light leading-relaxed text-foreground/75">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link {...jump("craft")} className="btn-ghost mt-6">{factoryStory.cta} <span aria-hidden className="ml-3">→</span></Link>
        </div>
      </div>
    </section>
  );
}

export function ImmersiveFooter() {
  return (
    <footer id="studio" className={`exp-immersive bg-background text-foreground ${wrap} pt-20 pb-10`}>
      <div className="flex flex-col items-center text-center">
        <FooterLine className="font-exp text-4xl md:text-6xl font-light leading-none" />
        <FullLogo tone="light" className="mt-14 h-20 w-auto" />
      </div>
      <FooterColumns className="mt-16 grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr] text-center sm:text-left" label={tag} listCls="mt-5 space-y-2.5 text-sm font-light" textCls="mt-5 text-sm font-light leading-relaxed text-foreground/75" />
      <FooterBottom className="mt-16 pt-6 border-t border-foreground/10 flex flex-col md:flex-row flex-wrap justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-exp-accent" />
    </footer>
  );
}

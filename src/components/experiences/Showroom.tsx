/**
 * 05 — Showroom (customer-first): built around the four questions a buyer actually has —
 * "will it still look warm?", "is it really better than wood?", "which one suits me?", "how do I start?".
 * Hook: an X-ray hero — drag (or hover) across the kitchen and the finish peels back to the steel frame.
 * Then a look-first collection picker that ends in a pre-filled enquiry.
 * Motion writes styles via refs in rAF; reduced motion gets a static 50/50 split.
 */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import hero from "@/assets/hero.jpg";
// Half-speed, motion-interpolated (48 fps) cut of hero-film.mp4 with a crossfaded, seamless loop.
import heroFilm from "@/assets/hero-film-slow.mp4";
import { CtaButtons, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, Pillars, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { prefersReducedMotion } from "@/hooks/use-experience";
import { closingCta, collectionFilters, factoryStory, heroCopy, kitchenCollections, kitchensSection, materialStory, processSteps, steelVsWood, trustBar } from "@/lib/content";
import { pad } from "./primitives";

const wrap = "px-5 md:px-12";
const tag = "text-[10px] uppercase tracking-[0.32em] text-exp-accent font-medium";


/* ── Hero: X-ray split ──────────────────────────────────────────────────────── */
export function ShowroomHero() {
  const section = useRef<HTMLElement>(null);
  const finish = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  /** The film plays on both sides: `film` (finish, the master clock) and `steelFilm` (follows it). */
  const film = useRef<HTMLVideoElement>(null);
  const steelFilm = useRef<HTMLVideoElement>(null);
  const s = useRef({ target: 50, cur: 0, dragging: false, intro: true });
  const [value, setValue] = useState(50);

  useEffect(() => {
    const el = section.current; if (!el) return;
    const still = prefersReducedMotion();
    const st = s.current;
    if (still) { st.cur = st.target = 50; st.intro = false; }
    const vids = [film.current, steelFilm.current].filter((v): v is HTMLVideoElement => !!v);
    const play = () => { if (!still) vids.forEach((v) => { void v.play().catch(() => { /* autoplay blocked: poster stays */ }); }); };
    const pause = () => vids.forEach((v) => v.pause());
    if (still) pause(); else play();
    let raf = 0, visible = true;
    const t0 = performance.now();
    const paint = () => {
      const v = st.cur.toFixed(2);
      // Finish shows to the right of the handle; dragging right uncovers more steel.
      if (finish.current) finish.current.style.clipPath = `inset(0 0 0 ${v}%)`;
      if (handle.current) handle.current.style.left = `${v}%`;
    };
    const tick = (t: number) => {
      if (st.intro) {
        // Opening sweep, left → right: all finish → mostly steel → settle, so the trick explains itself.
        const k = Math.min(1, (t - t0 - 900) / 2600);
        if (k > 0) st.target = k < 0.5 ? (k / 0.5) * 72 : 72 - ((k - 0.5) / 0.5) * 30;
        if (k >= 1) st.intro = false;
      }
      st.cur += (st.target - st.cur) * (st.dragging ? 0.35 : 0.09);
      paint();
      // Keep the steel copy of the film on the same frame as the finish copy.
      const a = film.current, b = steelFilm.current;
      if (a && b && Math.abs(a.currentTime - b.currentTime) > 0.12) b.currentTime = a.currentTime;
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      if (visible) { play(); if (!raf && !still) raf = requestAnimationFrame(tick); } else pause();
    });
    io.observe(el);
    if (still) paint(); else raf = requestAnimationFrame(tick);

    const at = (clientX: number) => {
      const r = el.getBoundingClientRect();
      st.intro = false;
      st.target = Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100));
      if (still) { st.cur = st.target; paint(); }
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse" || st.dragging) at(e.clientX); };
    const down = (e: PointerEvent) => { if ((e.target as Element).closest("a,button")) return; st.dragging = true; at(e.clientX); };
    const up = () => { if (st.dragging) { st.dragging = false; setValue(Math.round(st.target)); } };
    const leave = (e: PointerEvent) => { if (e.pointerType === "mouse") setValue(Math.round(st.target)); };
    // Browsers pause muted video in background tabs; resume when the visitor comes back.
    const onVis = () => { if (!document.hidden && visible) play(); };
    document.addEventListener("visibilitychange", onVis);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerleave", leave);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener("visibilitychange", onVis);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    };
  }, []);

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0;
    if (!d) return;
    e.preventDefault();
    const st = s.current; st.intro = false;
    st.target = Math.max(4, Math.min(96, st.target + d));
    if (prefersReducedMotion()) st.cur = st.target;
    setValue(Math.round(st.target));
  };

  return (
    <section ref={section} className="dark relative h-[100svh] min-h-[660px] overflow-hidden bg-background text-foreground select-none [touch-action:pan-y] cursor-ew-resize">
      {/* Steel side (underneath): the same room as a blueprint of the frame. */}
      <div aria-hidden className="absolute inset-0">
        <video ref={steelFilm} src={heroFilm} poster={hero} muted loop playsInline autoPlay preload="auto" tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover [filter:grayscale(1)_contrast(1.6)_brightness(1.25)]" />
        {/* Brushed-steel sheen: fine vertical grain + a cool diagonal highlight. */}
        <div className="absolute inset-0 opacity-50 mix-blend-overlay [background:repeating-linear-gradient(90deg,rgba(255,255,255,.18)_0_1px,transparent_1px_3px),linear-gradient(115deg,transparent_20%,rgba(255,255,255,.55)_45%,transparent_70%)]" />
        <div className="absolute inset-0 mix-blend-screen [background:linear-gradient(160deg,color-mix(in_oklab,var(--brand-limestone)_45%,transparent),color-mix(in_oklab,var(--brand-taupe-light)_20%,transparent))]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(var(--brand-champagne)_1px,transparent_1px),linear-gradient(90deg,var(--brand-champagne)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      {/* Finish side (on top), clipped to the right of the handle. */}
      <div ref={finish} className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: "inset(0 0 0 0%)" }}>
        <video ref={film} src={heroFilm} poster={hero} muted loop playsInline autoPlay preload="auto" aria-label="A slow walk through a STELAARC steel kitchen with a stone-finished island"
          className="absolute inset-0 h-full w-full object-cover" />
      </div>

      {/* Quiet ground behind the headline so type stays crisp over the bright steel side. */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/80 via-background/30 to-transparent" />

      {/* Handle, with two small labels that travel with it. */}
      <div ref={handle} className="absolute inset-y-0 z-10 w-0" style={{ left: "0%" }}>
        <span className="absolute inset-y-0 -left-px w-[2px] bg-foreground/90 shadow-[0_0_24px_rgba(0,0,0,.5)]" />
        <span aria-hidden className="absolute top-[24%] right-11 mt-[1.6rem] whitespace-nowrap text-[10px] uppercase tracking-[0.4em] text-foreground/80">Steel</span>
        <span aria-hidden className="absolute top-[24%] left-11 mt-[1.6rem] whitespace-nowrap text-[10px] uppercase tracking-[0.4em] text-foreground/80">Finish</span>
        <div role="slider" tabIndex={0} aria-label="Peel back the finish to see the steel frame" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} onKeyDown={onKey}
          className="absolute top-[24%] left-0 -translate-x-1/2 grid h-16 w-16 place-items-center rounded-full bg-foreground text-background shadow-[0_18px_40px_-10px_rgba(0,0,0,.6)] cursor-grab active:cursor-grabbing">
          <span aria-hidden className="text-lg tracking-tighter">‹ ›</span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/70 to-transparent" />

      <div className="relative z-20 flex h-full flex-col justify-end px-5 md:px-12 pb-24 md:pb-20 pointer-events-none [&_a]:pointer-events-auto">
        <p className="rise eyebrow" style={{ animationDelay: "300ms" }}>{heroCopy.eyebrow}</p>
        <h1 className="font-exp mt-5 text-[13vw] md:text-[6.6vw] font-light leading-[0.92] tracking-[-0.015em]">
          <span className="mask"><span className="mask-inner" style={{ animationDelay: "450ms" }}>{materialStory.title}</span></span>
          <span className="mask"><span className="mask-inner italic text-steel-light" style={{ animationDelay: "650ms" }}>{materialStory.accent}</span></span>
        </h1>
        <div className="mt-7 flex flex-col md:flex-row md:items-end md:justify-between gap-7">
          <p className="rise max-w-lg text-base md:text-lg font-light leading-relaxed text-foreground/80" style={{ animationDelay: "900ms" }}>{heroCopy.intro}</p>
          <div className="rise flex flex-wrap gap-3" style={{ animationDelay: "1100ms" }}>
            <a href="#pick" className="btn-primary">Find your look <span aria-hidden>↓</span></a>
            <Link to="/enquire" className="btn-ghost">{heroCopy.secondary}</Link>
          </div>
        </div>
        <p className="rise mt-8 hidden md:flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-steel" style={{ animationDelay: "1500ms" }}>
          <span className="h-px w-8 bg-detail" />Drag across the kitchen to see what's inside
        </p>
      </div>
    </section>
  );
}

/* ── "What look do you love?" — pick a look, then a collection, then enquire ─── */
function Picker() {
  const [look, setLook] = useState<(typeof collectionFilters)[number]>("All");
  const list = look === "All" ? kitchenCollections : kitchenCollections.filter((c) => (c.filters as string[]).includes(look));
  const [slug, setSlug] = useState(kitchenCollections[0]!.slug);
  const active = list.find((c) => c.slug === slug) ?? list[0]!;
  const n = kitchenCollections.indexOf(active) + 1;
  const pill = (on: boolean) => `rounded-full px-4 py-2.5 text-[13px] transition-all duration-300 ${on ? "bg-foreground text-background shadow-[0_10px_24px_-12px_var(--shadow)]" : "bg-card/70 text-foreground/80 hover:bg-card"}`;
  return (
    <section id="pick" aria-labelledby="sr-pick" className={`${wrap} scroll-mt-24 py-24 md:py-32`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <Reveal><p className={tag}>{kitchensSection.eyebrow}</p></Reveal>
          <Reveal delay={80}><h2 id="sr-pick" className="font-exp mt-5 text-5xl md:text-7xl font-light leading-[0.95]">What look <span className="em-accent">do you love?</span></h2></Reveal>
        </div>
        <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/75">{kitchensSection.text}</p></Reveal>
      </div>

      <div role="group" aria-label="Filter by look" className="mt-10 flex flex-wrap gap-2">
        {collectionFilters.map((f) => <button key={f} type="button" aria-pressed={look === f} onClick={() => setLook(f)} className={pill(look === f)}>{f}</button>)}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="dark relative aspect-[4/3] overflow-hidden rounded-[22px] bg-background">
            {kitchenCollections.map((c) => (
              <img key={c.slug} src={c.image} alt={c.slug === active.slug ? `${c.name} kitchen collection (illustrative)` : ""} loading="lazy" decoding="async" style={{ objectPosition: c.pos }}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${c.slug === active.slug ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 md:p-7 text-foreground">
              <p className="text-[10px] uppercase tracking-[0.3em] text-detail">{active.chip}</p>
              <p className="font-exp mt-2 text-4xl md:text-5xl font-light">{active.name}</p>
            </div>
            <span className="absolute right-5 top-5 rounded-full bg-background/70 px-3 py-1.5 text-[11px] tabular-nums text-foreground backdrop-blur">{pad(n)} / {pad(kitchenCollections.length)}</span>
          </div>
          <ul className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" aria-label="Collections">
            {list.map((c) => (
              <li key={c.slug} className="shrink-0">
                <button type="button" aria-pressed={c.slug === active.slug} onClick={() => setSlug(c.slug)} className={`group relative block h-16 w-24 md:h-20 md:w-28 overflow-hidden rounded-xl ring-2 transition-all ${c.slug === active.slug ? "ring-foreground" : "ring-transparent opacity-70 hover:opacity-100"}`}>
                  <img src={c.image} alt="" style={{ objectPosition: c.pos }} className="h-full w-full object-cover" />
                  <span className="sr-only">{c.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div key={active.slug} className="lg:col-span-5 rounded-[22px] bg-card/60 p-6 md:p-9 [animation:rise_.6s_cubic-bezier(.2,.7,.1,1)]">
          <p className="font-exp text-3xl md:text-4xl font-light leading-tight">{active.line.lead} <span className="em-accent">{active.line.accent}</span></p>
          <p className="mt-5 text-[15px] font-light leading-relaxed text-foreground/80">{active.body}</p>
          <dl className="mt-7 divide-y divide-foreground/10 border-y border-foreground/10 text-sm">
            {active.specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3"><dt className="text-steel">{k}</dt><dd className="text-foreground/85">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/enquire" search={{ interest: "Modular Kitchen", collection: active.name }} className="btn-primary">Enquire about {active.name} <span aria-hidden>→</span></Link>
            <Link to="/collections/kitchens" hash={active.slug} className="btn-ghost">See details</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Big proof number: the single fact that beats plywood ───────────────────── */
function Proof() {
  const life = steelVsWood.rows.find((r) => r.label === "Product life");
  return (
    <section aria-labelledby="sr-proof" className={`${wrap} pt-24 md:pt-32`}>
      <div className="dark relative overflow-hidden rounded-[28px] bg-background text-foreground px-6 py-14 md:px-14 md:py-20">
        <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full [background:radial-gradient(circle,color-mix(in_oklab,var(--brand-bronze)_35%,transparent),transparent_70%)]" />
        <p className={tag}>{steelVsWood.eyebrow}</p>
        <h2 id="sr-proof" className="font-exp mt-5 text-4xl md:text-6xl font-light">{steelVsWood.title} <span className="em-accent">{steelVsWood.accent}</span></h2>
        {life && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-foreground/10 p-6 md:p-8">
              <p className="text-[11px] uppercase tracking-[0.28em] text-steel">{steelVsWood.columns[0]}</p>
              <p className="font-exp mt-3 text-5xl md:text-7xl font-light text-foreground/45 line-through decoration-1">{String(life.wood)}</p>
            </div>
            <div className="rounded-2xl bg-[var(--brand-bronze)] p-6 md:p-8 text-[var(--brand-espresso-night)]">
              <p className="text-[11px] uppercase tracking-[0.28em] opacity-75">{steelVsWood.columns[1]}</p>
              <p className="font-exp mt-3 text-5xl md:text-7xl font-light">{String(life.steel)}</p>
            </div>
          </div>
        )}
        <p className="mt-6 text-xs text-steel">{steelVsWood.footnote}</p>
      </div>
    </section>
  );
}

/* ── How it works: four plain steps ─────────────────────────────────────────── */
function Steps() {
  return (
    <section aria-labelledby="sr-steps" className={`${wrap} py-24 md:py-32`}>
      <Reveal><p className={tag}>{factoryStory.eyebrow}</p></Reveal>
      <Reveal delay={80}><h2 id="sr-steps" className="font-exp mt-5 text-4xl md:text-6xl font-light leading-[1]">{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
      <ol className="relative mt-14 grid gap-5 md:grid-cols-4">
        <span aria-hidden className="absolute left-0 right-0 top-7 hidden md:block h-px bg-foreground/15" />
        {processSteps.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <li className="relative h-full rounded-[20px] bg-card/60 p-6 transition-transform duration-500 hover:-translate-y-1">
              <span className="relative grid h-14 w-14 place-items-center rounded-full bg-foreground font-exp text-2xl text-background">{s.n}</span>
              <h3 className="mt-6 text-xl font-medium">{s.t}</h3>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-foreground/75">{s.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <Reveal><Link to="/craft" className="btn-ghost mt-10">{factoryStory.cta} <span aria-hidden className="ml-3">→</span></Link></Reveal>
    </section>
  );
}

export function ShowroomSections() {
  return (
    <>
      <TrustBar />
      <Picker />
      <Pillars className={`mx-5 md:mx-12 rounded-[22px] overflow-hidden`} />
      <Proof />
      <SteelVsWood />
      <Finishes />
      <BeyondKitchen />
      <Steps />
      <Advantage />
      <Faq />
      <Brochure />
      <section aria-labelledby="sr-cta" className={`${wrap} pb-24 md:pb-32`}>
        <div className="relative overflow-hidden rounded-[28px] bg-foreground px-6 py-16 md:px-16 md:py-24 text-center text-background">
          <p className="text-[10px] uppercase tracking-[0.32em] opacity-70">{closingCta.eyebrow}</p>
          <h2 id="sr-cta" className="font-exp mx-auto mt-6 max-w-3xl text-5xl md:text-7xl font-light leading-[0.95]">{closingCta.title} <span className="italic">{closingCta.accent}</span></h2>
          <p className="mx-auto mt-6 max-w-md text-lg font-light opacity-80">{closingCta.text}</p>
          <div className="dark mt-10 flex justify-center [--foreground:var(--brand-ivory)] [--background:var(--brand-espresso-night)]"><CtaButtons className="justify-center" /></div>
        </div>
      </section>
    </>
  );
}

export function ShowroomFooter() {
  return (
    <footer className={`exp-showroom bg-background text-foreground ${wrap} pt-16 pb-10 border-t border-foreground/10`}>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <FullLogo tone="light" className="h-16 w-auto" />
        <FooterLine className="font-exp text-3xl md:text-5xl font-light leading-none" />
      </div>
      <FooterColumns className="mt-14 grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr]" label={tag} />
      <FooterBottom className="mt-14 pt-6 border-t border-foreground/10 flex flex-col md:flex-row flex-wrap justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-steel" />
    </footer>
  );
}

/**
 * 07 — Warm Atelier: the five brand colours used as they are (Warm Ivory, Soft Limestone, Sand Beige,
 * Champagne Bronze, Dark Espresso). A light, sunlit hero, unlike the other concepts' dark ones: an
 * arch-framed room, leaf shadows swaying over the ground, champagne "brushed metal" ribbons that drift
 * with scroll and catch a light that follows the pointer. Arches repeat through the page; photos are
 * warm-graded (`atelier-warm`) so the dark photography sits on the light page; one Espresso band
 * (Craft) gives the page its rhythm. Every line of copy comes from content.ts.
 */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Award, Cog, Crosshair, Droplets, Layers, ShieldCheck, Sparkles, VolumeX, type LucideIcon } from "lucide-react";
import hero from "@/assets/hero.jpg";
import factory from "@/assets/factory.jpg";
import vanity from "@/assets/vanity.jpg";
import storage from "@/assets/storage.jpg";
import { Ctas } from "@/components/HeroCopy";
import { CtaButtons, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal, jump, type SectionId } from "@/components/site";
import { Brochure, Faq, Pillars, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { prefersReducedMotion } from "@/hooks/use-experience";
import {
  advantage, beyondKitchen, closingCta, factoryStory, finishes, heroCopy, kitchenCollections, kitchensSection, materialStory,
  processSteps, trustBar, whatsappLink, type AdvantageIcon,
} from "@/lib/content";
import { Parallax, pad, useInView } from "./primitives";

const wrap = "px-5 md:px-12 lg:px-20";
const tagCls = "text-[10px] uppercase tracking-[0.38em] text-exp-accent";
// Headings, section padding and big photos scale with screen HEIGHT as well as width, so on a short
// laptop screen a section's heading and its main visual still fit on one screen together.
const h2 = "font-exp text-[2.6rem] leading-[1] md:text-[clamp(2.75rem,min(5.4vw,10svh),4.5rem)] font-light";
const sec = "py-20 md:py-[clamp(4.5rem,14svh,8rem)]";
const gap = "mt-[clamp(1.25rem,4svh,2rem)]";
const arch = "rounded-t-[999px] rounded-b-[28px]";
const lift = "transition-[transform,box-shadow] duration-700 ease-out group-hover:-translate-y-2 group-hover:shadow-[0_40px_70px_-35px_var(--shadow)]";

/** Section label in the board's editorial style: "/03 — Kitchen Collections" → "/03 ── Kitchen Collections". */
function Tag({ children, className = "" }: { children: string; className?: string }) {
  const m = /^(\d+)\s+—\s+(.*)$/.exec(children);
  return (
    <p className={`flex items-center gap-3 ${tagCls} ${className}`}>
      {m ? <><span className="tabular-nums">/{m[1]}</span><span aria-hidden className="h-px w-8 bg-[var(--brand-bronze)]" />{m[2]}</> : children}
    </p>
  );
}

/** Photo in an arch that rises into place (dome-shaped clip) when scrolled into view. */
function ArchReveal({ src, alt, className = "", imgStyle }: { src: string; alt: string; className?: string; imgStyle?: CSSProperties }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  return (
    // Observe the unclipped wrapper: Chrome treats a fully clip-path'd target as never intersecting.
    <div ref={ref} className={`relative ${className}`}>
      <div data-in={inView ? "" : undefined} className={`arch-wipe absolute inset-0 overflow-hidden ${arch}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" style={imgStyle} className="atelier-warm h-full w-full object-cover" />
      </div>
    </div>
  );
}

/* ── Material textures drawn in CSS from the brand primitives (no product photography implied) ── */
const tx = {
  stone: "radial-gradient(ellipse 120% 60% at 20% 10%, var(--brand-ivory-bright), transparent 60%), linear-gradient(118deg, transparent 0 38%, color-mix(in oklab, var(--brand-taupe-light) 55%, transparent) 39%, transparent 41% 62%, color-mix(in oklab, var(--brand-sand) 80%, transparent) 63%, transparent 66%), linear-gradient(160deg, var(--brand-limestone) 0%, var(--brand-ivory) 50%, var(--brand-limestone-soft) 100%)",
  glass: "linear-gradient(115deg, transparent 0 30%, color-mix(in oklab, var(--brand-ivory-bright) 60%, transparent) 34%, transparent 40% 58%, color-mix(in oklab, var(--brand-ivory-bright) 35%, transparent) 61%, transparent 66%), linear-gradient(160deg, var(--brand-champagne), var(--brand-bronze) 60%, var(--brand-bronze-deep))",
  honeycomb: "radial-gradient(circle at 50% 50%, transparent 4.5px, color-mix(in oklab, var(--brand-espresso) 16%, transparent) 5px 6px, transparent 6.5px) 0 0 / 13px 13px, linear-gradient(150deg, var(--brand-sand-soft), var(--brand-sand))",
  timber: "repeating-linear-gradient(90deg, color-mix(in oklab, var(--brand-bronze-ink) 35%, transparent) 0 1px, transparent 1px 7px, color-mix(in oklab, var(--brand-bronze-ink) 18%, transparent) 7px 9px, transparent 9px 17px), linear-gradient(180deg, var(--brand-bronze), var(--brand-bronze-deep))",
  panel: "linear-gradient(90deg, transparent 14%, color-mix(in oklab, var(--brand-espresso) 18%, transparent) 14% 14.6%, transparent 14.6% 85.4%, color-mix(in oklab, var(--brand-espresso) 18%, transparent) 85.4% 86%, transparent 86%), linear-gradient(0deg, transparent 12%, color-mix(in oklab, var(--brand-espresso) 18%, transparent) 12% 12.5%, transparent 12.5% 87.5%, color-mix(in oklab, var(--brand-espresso) 18%, transparent) 87.5% 88%, transparent 88%), linear-gradient(165deg, var(--brand-limestone-soft), var(--brand-sand))",
  sheen: "radial-gradient(ellipse 80% 50% at 70% 25%, color-mix(in oklab, var(--brand-ivory-bright) 85%, transparent), transparent 60%), linear-gradient(170deg, var(--brand-ivory-bright), var(--brand-limestone) 55%, var(--brand-sand-soft))",
  powder: "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--brand-espresso) 20%, transparent) 1px, transparent 0) 0 0 / 4px 4px, linear-gradient(140deg, var(--brand-taupe-light), var(--brand-taupe))",
  leather: "radial-gradient(circle at 2px 2px, color-mix(in oklab, var(--brand-espresso-night) 28%, transparent) 1.2px, transparent 0) 0 0 / 6px 6px, radial-gradient(ellipse at 30% 20%, color-mix(in oklab, var(--brand-champagne) 35%, transparent), transparent 60%), linear-gradient(140deg, var(--brand-bronze-ink), var(--brand-espresso-soft))",
} as const;
const collectionTexture: Record<string, string> = {
  stelaporcela: tx.stone, stelavetro: tx.glass, stelamatrix: tx.honeycomb, stelatimber: tx.timber,
  stelarustica: tx.panel, stelacrilique: tx.sheen, stelavarde: tx.powder,
};
const finishTexture = [tx.timber, tx.glass, tx.stone, tx.leather];

/* ── Line icons for the hero's room row (1.25 px strokes, drawn on a 32 grid) ── */
const icon = (d: ReactNode) => (
  <svg viewBox="0 0 32 32" aria-hidden className="h-7 w-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);
const rooms: { label: string; to: SectionId; svg: ReactNode }[] = [
  { label: "Kitchens", to: "collections", svg: icon(<><path d="M4 14h24v14H4z" /><path d="M4 19h24M16 14v14M9 23.5h2M21 23.5h2" /><path d="M10 14V9a3 3 0 0 1 6 0" /></>) },
  { label: "Wardrobes", to: "more", svg: icon(<><path d="M7 4h18v24H7z" /><path d="M16 4v24M13.5 15v2M18.5 15v2M7 28v1.5M25 28v1.5" /></>) },
  { label: "Vanities", to: "more", svg: icon(<><path d="M5 17h22v8H5z" /><path d="M10 17a6 3 0 0 1 12 0M16 8v6M13 8h6M10 21h12" /></>) },
  { label: "Interiors", to: "enquire", svg: icon(<><path d="M4 28V14L16 5l12 9v14z" /><path d="M12 28v-8h8v8" /></>) },
];

/** Two broad champagne bands with a thin highlight each — the curved brushed-metal motif from the brand board. */
function Ribbons({ id, className = "", draw = true }: { id: string; className?: string; draw?: boolean }) {
  const bands = ["M 900 40 C 640 160, 560 470, 150 900", "M 980 250 C 760 330, 700 640, 420 980"];
  const anim = draw ? "atelier-ribbon" : "";
  return (
    <svg viewBox="0 0 900 900" preserveAspectRatio="xMaxYMid slice" aria-hidden className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-ivory-bright)" />
          <stop offset=".45" stopColor="var(--brand-champagne)" />
          <stop offset=".7" stopColor="var(--brand-bronze)" />
          <stop offset="1" stopColor="var(--brand-sand)" />
        </linearGradient>
      </defs>
      {bands.map((d, i) => (
        <g key={d}>
          <path d={d} pathLength={1} className={anim} stroke={`url(#${id})`} strokeWidth={i ? 70 : 120} strokeLinecap="round" fill="none" opacity={i ? 0.28 : 0.38} style={{ animationDelay: `${400 + i * 350}ms` }} />
          <path d={d} pathLength={1} className={anim} stroke="var(--brand-bronze)" strokeWidth={1.2} fill="none" opacity={0.7} style={{ animationDelay: `${700 + i * 350}ms` }} />
        </g>
      ))}
    </svg>
  );
}

/** A branch of leaves, drawn as a shadow: the board's "morning light through a plant" touch. */
function Leaves({ className = "" }: { className?: string }) {
  const leaves = [
    [120, 70, 20], [175, 118, -30], [215, 150, 35], [262, 200, -25], [300, 228, 40], [345, 282, -20],
    [380, 312, 45], [420, 365, -15], [150, 40, 70], [240, 120, 80], [330, 210, 75], [405, 290, 85],
  ] as const;
  return (
    <svg viewBox="0 0 520 460" aria-hidden className={className}>
      <g fill="var(--brand-espresso)">
        <path d="M 0 0 C 120 60, 260 170, 470 420" stroke="var(--brand-espresso)" strokeWidth="5" fill="none" />
        {leaves.map(([x, y, r]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="46" ry="15" transform={`rotate(${r} ${x} ${y})`} />)}
      </g>
    </svg>
  );
}

export function AtelierHero() {
  const [first, second] = heroCopy.lines;
  const section = useRef<HTMLElement>(null);
  const ribbons = useRef<HTMLDivElement>(null);
  const sheen = useRef<HTMLDivElement>(null);

  // Ribbons drift against scroll; a soft light follows the pointer and makes the metal catch it.
  // Writes styles in rAF, runs only while the hero is on screen, and stays still for reduced motion.
  useEffect(() => {
    const el = section.current, rb = ribbons.current, sh = sheen.current;
    if (!el || !rb || !sh || prefersReducedMotion()) return;
    const st = { tx: 0.72, ty: 0.32, x: 0.72, y: 0.32, on: false, raf: 0 };
    const tick = () => {
      st.x += (st.tx - st.x) * 0.06; st.y += (st.ty - st.y) * 0.06;
      const h = el.offsetHeight || 1, p = Math.min(1, Math.max(0, window.scrollY / h));
      rb.style.transform = `translate3d(0, ${(-p * 90).toFixed(1)}px, 0) rotate(${(p * -3).toFixed(2)}deg)`;
      sh.style.transform = `translate3d(${(st.x * el.offsetWidth).toFixed(1)}px, ${(st.y * h).toFixed(1)}px, 0) translate(-50%, -50%)`;
      if (st.on) st.raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!st.on) { st.on = true; st.raf = requestAnimationFrame(tick); } };
    const stop = () => { st.on = false; cancelAnimationFrame(st.raf); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      st.tx = (e.clientX - r.left) / r.width; st.ty = (e.clientY - r.top) / r.height;
    };
    const io = new IntersectionObserver(([e]) => (e?.isIntersecting ? start() : stop()));
    io.observe(el);
    el.addEventListener("pointermove", move);
    return () => { io.disconnect(); stop(); el.removeEventListener("pointermove", move); };
  }, []);

  return (
    <section ref={section} aria-labelledby="at-hero" className="exp-atelier relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background text-foreground">
      {/* Warm ground, a slow pool of light, leaf shadows, then the champagne ribbons and the light they catch. */}
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(118deg,var(--brand-ivory-bright)_0%,var(--brand-ivory)_42%,var(--brand-limestone)_100%)]" />
      <div aria-hidden className="atelier-glow absolute -left-[15%] -top-[25%] -z-10 h-[90vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand-champagne)_60%,transparent),transparent)]" />
      <Leaves className="atelier-leaves absolute -left-24 -top-16 -z-10 w-[85vw] max-w-[700px] opacity-[0.09] md:w-[44vw]" />
      <div ref={ribbons} aria-hidden className="absolute inset-0 -z-10 will-change-transform">
        <Ribbons id="at-sheen-hero" className="absolute inset-y-0 right-0 h-full w-full md:w-[70vw]" />
      </div>
      <div ref={sheen} aria-hidden className="pointer-events-none absolute left-0 top-0 -z-10 h-[46vw] max-h-[620px] w-[46vw] max-w-[620px] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand-ivory-bright)_95%,transparent),transparent)] mix-blend-soft-light"
        style={{ transform: "translate3d(72vw, 30vh, 0) translate(-50%, -50%)" }} />

      <div className={`${wrap} flex-1 grid items-center gap-12 pt-24 pb-6 md:grid-cols-12 md:gap-8 md:pt-[clamp(5rem,13svh,8rem)] md:pb-[clamp(.75rem,3svh,2.5rem)]`}>
        <div className="md:col-span-6">
          <p className={`rise flex items-center gap-4 ${tagCls}`} style={{ animationDelay: "200ms" }}>
            <span aria-hidden className="h-px w-10 bg-[var(--brand-bronze)]" />{heroCopy.eyebrow}
          </p>
          <h1 id="at-hero" className="font-exp mt-[clamp(1.25rem,3.5svh,2rem)] text-[3.1rem] leading-[0.95] sm:text-7xl md:text-[clamp(3rem,min(6.2vw,10.5svh),6.4rem)] font-light tracking-[-0.01em]">
            <span className="mask"><span className="mask-inner" style={{ animationDelay: "300ms" }}>{first}</span></span>
            <span className="mask"><span className="mask-inner em-accent" style={{ animationDelay: "480ms" }}>{second}</span></span>
          </h1>
          <p className="rise mt-[clamp(1rem,3.5svh,2rem)] max-w-md text-base md:max-w-lg md:text-[clamp(.95rem,2.1svh,1.125rem)] font-light leading-relaxed text-foreground/75" style={{ animationDelay: "900ms" }}>{heroCopy.intro}</p>
          {/* Phone: the room comes up before the buttons instead of below the fold. */}
          <div className={`rise md:hidden mt-8 h-56 overflow-hidden ${arch} ring-1 ring-[var(--brand-bronze)]/30 shadow-[0_30px_60px_-30px_var(--shadow)]`} style={{ animationDelay: "1100ms" }}>
            <img src={hero} alt="Steel kitchen with a stone-finished island (illustrative)" decoding="async" className="atelier-warm atelier-settle h-full w-full object-cover" style={{ objectPosition: "60% 72%" }} />
          </div>
          <div className="mt-[clamp(1.25rem,4.5svh,2.5rem)]"><Ctas /></div>
        </div>

        <div className="hidden md:flex md:col-span-6 md:justify-end lg:col-span-5 lg:col-start-8">
          {/* Sized by screen height so the whole hero always fits one screen. */}
          <div className="relative">
          <div className={`rise relative ${arch} overflow-hidden bg-card shadow-[0_50px_90px_-40px_var(--shadow)] ring-1 ring-[var(--brand-bronze)]/30`} style={{ animationDelay: "500ms" }}>
            <div className="aspect-[4/5] h-[clamp(17rem,calc(100svh-15rem),37.5rem)] max-w-full">
              <img src={hero} alt="Steel kitchen with a stone-finished island (illustrative)" fetchPriority="high" decoding="async" className="atelier-warm atelier-settle h-full w-full object-cover" style={{ objectPosition: "62% 70%" }} />
            </div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[var(--brand-espresso)]/20 via-transparent to-[var(--brand-ivory)]/15" />
          </div>
          {/* Small overlapping card: the material promise. */}
          <div className="rise absolute bottom-[8%] -left-12 flex w-[16rem] items-center gap-4 rounded-[22px] bg-[var(--brand-ivory-bright)]/90 p-3 pr-5 shadow-[0_30px_60px_-30px_var(--shadow)] ring-1 ring-foreground/10 backdrop-blur-md" style={{ animationDelay: "1300ms" }}>
            <img src={vanity} alt="" decoding="async" className="atelier-warm h-16 w-16 shrink-0 rounded-[16px] object-cover" />
            <p className="font-exp text-xl leading-tight">{materialStory.title} <span className="em-accent">{materialStory.accent}</span></p>
          </div>
          </div>
        </div>
      </div>

      {/* Room row, like the board's laptop page: icon + label, hairlines between. */}
      <nav aria-label="Rooms" className={`rise ${wrap} relative pb-5 md:pb-[clamp(.75rem,2.5svh,2rem)]`} style={{ animationDelay: "1700ms" }}>
        <ul className="grid grid-cols-2 gap-y-3 border-t border-foreground/12 pt-5 sm:flex md:pt-[clamp(.75rem,2.2svh,1.5rem)]">
          {rooms.map((r, i) => (
            <li key={r.label} className={`sm:flex-1 ${i ? "sm:border-l sm:border-foreground/12" : ""}`}>
              <Link {...jump(r.to)} className="group flex items-center gap-3 py-1 text-[11px] uppercase tracking-[0.28em] text-foreground/75 transition-colors hover:text-foreground sm:justify-center">
                <span className="text-[var(--brand-bronze-deep)] transition-transform duration-500 group-hover:-translate-y-0.5">{r.svg}</span>{r.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export function AtelierSections() {
  return (
    <>
      <TrustBar />

      <section id="intro" aria-labelledby="at-material" className={`${wrap} ${sec}`}>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
          <ArchReveal src={storage} alt="Steel storage wall in a warm finish (illustrative)" className="aspect-[4/5] w-full md:col-span-5 md:w-auto md:max-w-full md:h-[clamp(20rem,calc(100svh-9rem),36rem)] md:justify-self-center" />
          <div className="md:col-span-6 md:col-start-7">
            <Reveal><Tag>{materialStory.eyebrow}</Tag></Reveal>
            <Reveal delay={100}><h2 id="at-material" className={`${h2} ${gap}`}>{materialStory.title}<br /><span className="em-accent">{materialStory.accent}</span></h2></Reveal>
            <Reveal delay={200}><p className={`${gap} max-w-lg text-base md:text-[clamp(.95rem,2.1svh,1.125rem)] font-light leading-relaxed text-foreground/75`}>{materialStory.text}</p></Reveal>
            <Reveal delay={260}>
              <ul className={`${gap} grid max-w-lg grid-cols-3 gap-3`}>
                {[trustBar[1], trustBar[2], trustBar[3]].map((t) => (
                  <li key={t} className="rounded-[18px] bg-card px-4 py-[clamp(.75rem,2.4svh,1.25rem)] text-[13px] font-light leading-snug">{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={320}><Link {...jump("steel")} className={`btn-ghost ${gap}`}>{materialStory.cta} <span aria-hidden className="ml-3">→</span></Link></Reveal>
          </div>
        </div>
      </section>

      <section aria-label="Four pillars of steel" className={`${wrap} pb-20 md:pb-[clamp(4.5rem,14svh,8rem)]`}>
        <Pillars className="rounded-[28px] overflow-hidden" />
      </section>

      <SteelVsWood />
      <Kitchens />
      <Rooms />
      <FinishBoard />
      <Advantages />
      <Craft />
      <Faq />
      <Brochure />

      <section id="enquire" aria-labelledby="at-cta" className={`${wrap} ${sec}`}>
        <div className="relative overflow-hidden rounded-[36px] bg-card">
          <div aria-hidden className="absolute -right-[20%] -top-[40%] h-[140%] w-[70%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand-ivory-bright)_80%,transparent),transparent)]" />
          <div className="relative grid items-center gap-10 p-7 md:grid-cols-12 md:p-[clamp(2.5rem,7svh,4rem)]">
            <div className="md:col-span-7">
              <Reveal><Tag>{closingCta.eyebrow}</Tag></Reveal>
              <Reveal delay={120}><h2 id="at-cta" className={`font-exp ${gap} text-5xl md:text-[clamp(3rem,min(6.4vw,11svh),6rem)] font-light leading-[0.92]`}>{closingCta.title} <span className="em-accent">{closingCta.accent}</span></h2></Reveal>
              <Reveal delay={180}><p className={`${gap} max-w-md text-lg font-light text-foreground/75`}>{closingCta.text}</p></Reveal>
              <Reveal delay={240}><CtaButtons className="mt-[clamp(1.5rem,5svh,3rem)]" /></Reveal>
            </div>
            <ArchReveal src={hero} alt="" className="aspect-[4/5] w-full md:col-span-4 md:col-start-9 md:w-auto md:max-w-full md:h-[clamp(17rem,calc(100svh-14rem),30rem)] md:justify-self-end" imgStyle={{ objectPosition: "62% 70%" }} />
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Seven kitchen collections led by their finish, not by a photo: each card is that collection's
 * material, with a small arch window onto the room. The photos are crops of the same few shots
 * until collection photography exists, so leading with them made the cards look repeated.
 */
function Kitchens() {
  return (
    <section id="collections" aria-labelledby="at-kitchens" className={`${wrap} ${sec}`}>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal><Tag>{kitchensSection.eyebrow}</Tag></Reveal>
          <Reveal delay={100}><h2 id="at-kitchens" className={`${h2} ${gap}`}>{kitchensSection.title} <span className="em-accent">{kitchensSection.accent}</span></h2></Reveal>
        </div>
        <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/75">{kitchensSection.text}</p></Reveal>
      </div>
      <div role="list" className="mt-[clamp(2.5rem,7svh,3.5rem)] grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {kitchenCollections.map((c, i) => (
          <Reveal key={c.slug} delay={(i % 4) * 80}>
            <div role="listitem">
              <Link {...jump("collections")} className="group block">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-[24px] ring-1 ring-foreground/10 ${lift}`} style={{ background: collectionTexture[c.slug] ?? tx.stone }}>
                  <span title={c.chip} className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full bg-[var(--brand-ivory-bright)]/85 px-3 py-1.5 text-[10px] tracking-[0.12em] text-foreground backdrop-blur">{c.chip}</span>
                  <div className={`absolute bottom-4 right-4 h-[46%] w-[38%] overflow-hidden ${arch} ring-2 ring-[var(--brand-ivory-bright)]/80 shadow-[0_20px_40px_-20px_var(--shadow)]`}>
                    <img src={c.image} alt={`${c.name} kitchen collection (illustrative)`} loading="lazy" decoding="async" style={{ objectPosition: c.pos }} className="atelier-warm absolute inset-0 h-full w-full object-cover scale-[1.4] transition-transform duration-[1800ms] ease-out group-hover:scale-[1.55]" />
                  </div>
                </div>
                <div className="mt-5 flex items-baseline gap-4">
                  <span className="text-[11px] tabular-nums text-steel">{pad(i + 1)}</span>
                  <div>
                    <h3 className="font-exp text-2xl md:text-3xl font-light">{c.name}</h3>
                    <p className="mt-2 text-[15px] font-light leading-relaxed text-foreground/70">{c.short}</p>
                  </div>
                </div>
              </Link>
            </div>
          </Reveal>
        ))}
        <Reveal delay={240}>
          <div className="grid h-full min-h-56 place-items-center rounded-[24px] border border-[var(--brand-bronze)]/40 p-10">
            <Link {...jump("collections")} className="btn-primary">{kitchensSection.cta} <span aria-hidden>→</span></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Wardrobes, vanities, credenzas in arch frames on a Sand band. */
function Rooms() {
  return (
    <section id="more" aria-labelledby="at-more" className={`blend-y ${wrap} py-24 md:py-[clamp(6rem,18svh,10rem)]`}>
      <div className="flex flex-col items-center text-center">
        <Reveal><Tag>{beyondKitchen.eyebrow}</Tag></Reveal>
        <Reveal delay={100}><h2 id="at-more" className={`${h2} ${gap}`}>{beyondKitchen.title} <span className="em-accent">{beyondKitchen.accent}</span></h2></Reveal>
      </div>
      <div className="mt-[clamp(2.5rem,7svh,4rem)] grid gap-12 md:grid-cols-3 md:gap-8">
        {beyondKitchen.cards.map((c, i) => (
          <Reveal key={c.name} delay={i * 110}>
            <article className="group text-center">
              <div className={`mx-auto w-fit max-w-full ${arch} ${lift}`}>
                <ArchReveal src={c.image} alt={`${c.name} (illustrative)`} className="aspect-[3/4] w-[min(24rem,80vw)] max-w-full md:w-auto md:h-[clamp(17rem,calc(100svh-17rem),30rem)]" />
              </div>
              <h3 className="font-exp mt-[clamp(1rem,3svh,1.75rem)] text-3xl md:text-[clamp(1.5rem,2.2vw,1.875rem)] font-light">{c.name}</h3>
              <p className="mx-auto mt-3 max-w-xs text-[15px] font-light leading-relaxed text-foreground/75">{c.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <p className="mx-auto mt-[clamp(2.5rem,7svh,4rem)] flex max-w-3xl flex-col items-center gap-4 rounded-[28px] bg-background/70 px-6 py-5 text-center text-[15px] font-light text-foreground/80 sm:flex-row sm:rounded-full sm:text-left">
          <span>{beyondKitchen.strip}</span>
          <Link {...jump("enquire")} className="link-line whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-foreground sm:ml-auto">{beyondKitchen.stripCta} <span aria-hidden>→</span></Link>
        </p>
      </Reveal>
    </section>
  );
}

/** Finishes as a sample board: big rounded chips with the family name and count underneath, like a palette card. */
function FinishBoard() {
  return (
    <section aria-labelledby="at-fin" className={`${wrap} ${sec}`}>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal><Tag>{finishes.eyebrow}</Tag></Reveal>
          <Reveal delay={100}><h2 id="at-fin" className={`${h2} ${gap}`}>{finishes.title} <span className="em-accent">{finishes.accent}</span></h2></Reveal>
        </div>
        <Reveal delay={150}><p className="max-w-sm text-base font-light leading-relaxed text-foreground/75">{finishes.text}</p></Reveal>
      </div>
      <div className="mt-[clamp(2.5rem,7svh,3.5rem)] rounded-[32px] bg-card/60 p-5 md:p-8 ring-1 ring-foreground/5">
        <ul className="grid grid-cols-2 gap-5 md:gap-8 lg:grid-cols-4">
          {finishes.families.map((f, i) => (
            <li key={f.t} className="group text-center">
              <Reveal delay={i * 90}>
                <div aria-hidden className={`aspect-square rounded-[28px] ring-1 ring-foreground/10 shadow-[0_24px_40px_-28px_var(--shadow)] ${lift}`} style={{ background: finishTexture[i] }} />
                <h3 className="mt-5 text-[12px] font-medium uppercase tracking-[0.18em]">{f.t}</h3>
                <p className="mt-1.5 text-[12px] tracking-[0.12em] text-steel">{f.n}</p>
                <p className="mx-auto mt-3 hidden max-w-[16rem] text-[14px] font-light leading-relaxed text-foreground/70 sm:block">{f.d}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <Reveal><a href={whatsappLink(finishes.ctaMessage)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-[clamp(2rem,5svh,3rem)]">{finishes.cta} <span aria-hidden className="ml-3">→</span></a></Reveal>
    </section>
  );
}

const advantageIcons: Record<AdvantageIcon, LucideIcon> = { years: Award, drop: Droplets, shield: ShieldCheck, cnc: Cog, quiet: VolumeX, sparkle: Sparkles, precision: Crosshair, panel: Layers };

/** Advantage points as soft limestone tiles with the icon in an ivory disc. */
function Advantages() {
  return (
    <section aria-labelledby="at-adv" className={`${wrap} pb-20 md:pb-[clamp(4.5rem,14svh,8rem)]`}>
      <Reveal><Tag>{advantage.eyebrow}</Tag></Reveal>
      <Reveal delay={100}><h2 id="at-adv" className={`${h2} ${gap}`}>{advantage.title} <span className="em-accent">{advantage.accent}</span></h2></Reveal>
      <ul className="mt-[clamp(2.5rem,7svh,3.5rem)] grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {advantage.points.map((p, i) => {
          const Icon = advantageIcons[p.icon];
          return (
            <li key={p.b} className="group">
              <Reveal delay={(i % 4) * 70} className={`h-full rounded-[24px] bg-card p-5 sm:p-7 md:p-[clamp(1.25rem,4svh,2rem)] ${lift}`}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-background text-[var(--brand-bronze-deep)] ring-1 ring-[var(--brand-bronze)]/30">
                  <Icon className="h-6 w-6" strokeWidth={1.25} aria-hidden />
                </span>
                <p className="mt-[clamp(1rem,3.5svh,1.75rem)] text-[15px] md:text-lg leading-snug"><strong className="font-medium">{p.b}</strong>{p.r && <span className="font-light text-foreground/70"> {p.r}</span>}</p>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The one Espresso band: factory story and the four steps, champagne ribbons glowing on dark. */
function Craft() {
  return (
    <section id="craft" aria-labelledby="at-craft" className={`${wrap} py-12 md:py-16`}>
      <div className="dark relative isolate overflow-hidden rounded-[36px] bg-[var(--brand-espresso)] px-6 py-16 text-foreground md:px-16 md:py-[clamp(3.5rem,11svh,6rem)]">
        <Ribbons id="at-sheen-craft" draw={false} className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-60 md:w-[60%]" />
        <div aria-hidden className="absolute -left-[15%] -top-[30%] -z-10 h-[80%] w-[60%] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand-bronze)_22%,transparent),transparent)]" />
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal><Tag>{factoryStory.eyebrow}</Tag></Reveal>
            <Reveal delay={100}><h2 id="at-craft" className={`${h2} ${gap}`}>{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
            <Reveal delay={180}><p className={`${gap} max-w-md text-base md:text-[clamp(.95rem,2.1svh,1.125rem)] font-light leading-relaxed text-foreground/75`}>{factoryStory.text}</p></Reveal>
            <Reveal delay={240} className="mt-[clamp(1.5rem,5svh,2.5rem)] hidden md:block">
              <Parallax src={factory} alt="STELAARC's own fabrication facility (illustrative)" className="aspect-[5/4] max-h-[45svh] rounded-[28px] ring-1 ring-[var(--brand-bronze)]/30" imgClassName="atelier-warm" drift={-30} zoom={1.15} />
            </Reveal>
          </div>
          <div role="list" className="grid gap-4 sm:grid-cols-2 md:col-span-6 md:col-start-7 md:self-center">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} delay={i * 90}>
                <div role="listitem" className="flex h-full flex-col rounded-[24px] bg-foreground/[0.05] p-7 ring-1 ring-foreground/10 backdrop-blur-sm md:p-[clamp(1.25rem,4svh,2rem)]">
                  <span className="font-exp text-5xl font-light text-exp-accent">{s.n}</span>
                  <h3 className="mt-[clamp(1rem,3.5svh,1.5rem)] text-xl font-normal">{s.t}</h3>
                  <p className="mt-3 text-[15px] font-light leading-relaxed text-foreground/75">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AtelierFooter() {
  return (
    <footer id="studio" className={`exp-atelier relative isolate overflow-hidden rounded-t-[36px] bg-card text-foreground ${wrap} pt-16 md:pt-[clamp(3.5rem,10svh,5rem)] pb-10`}>
      <Ribbons id="at-sheen-foot" draw={false} className="absolute -right-10 top-0 -z-10 h-[70%] w-[60%] opacity-50" />
      <div className="flex flex-col items-center text-center">
        <FooterLine className="font-exp text-4xl md:text-6xl font-light leading-none" />
        <FullLogo tone="light" className="mt-[clamp(2rem,6svh,3.5rem)] h-20 w-auto" />
      </div>
      <FooterColumns className="mt-[clamp(2.5rem,7svh,4rem)] grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr] text-center sm:text-left" label={tagCls} listCls="mt-5 space-y-2.5 text-sm font-light" textCls="mt-5 text-sm font-light leading-relaxed text-foreground/75" />
      {/* Large faint wordmark: the page ends on the name. */}
      <p aria-hidden className="pointer-events-none mt-[clamp(2rem,6svh,4rem)] select-none text-center font-exp text-[clamp(4rem,15vw,15rem)] font-light leading-[0.8] tracking-[0.04em] text-foreground/[0.07]">STELAARC</p>
      <FooterBottom className="mt-6 pt-6 border-t border-foreground/10 flex flex-col md:flex-row flex-wrap justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-exp-accent" />
    </footer>
  );
}

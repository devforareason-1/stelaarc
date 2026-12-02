/**
 * 06 — Room Viewer: calm, image-first. One big framed room over a blurred copy of itself; rooms
 * glide by on their own with a motion-blur swipe (thin progress lines, pauses while a card is open);
 * one or two dots per room open a small card with a single WhatsApp enquiry button.
 * Dots live in image coordinates (a CSS "cover" box per photo), so they stay on the object at any size.
 * Every card line comes from content.ts — no prices or invented claims.
 */
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import hero from "@/assets/hero.jpg";
import wardrobe from "@/assets/wardrobe.jpg";
import vanity from "@/assets/vanity.jpg";
import commercial from "@/assets/commercial.jpg";
// Same slow, motion-interpolated, seamlessly looping film as the Showroom hero.
import heroFilm from "@/assets/hero-film-slow.mp4";
import { CtaBand, FooterBottom, FooterColumns, FooterLine, FullLogo, Reveal, jump, type SectionId } from "@/components/site";
import { Advantage, BeyondKitchen, Brochure, Faq, Finishes, KitchenCollections, MaterialSection, SteelVsWood, TrustBar } from "@/components/home/blocks";
import { prefersReducedMotion } from "@/hooks/use-experience";
import { beyondKitchen, factoryStory, heroCopy, kitchenCollections, processSteps, whatsappLink } from "@/lib/content";

interface Spot {
  /** Position on the photo itself, in % of its width / height. */
  x: number; y: number;
  title: string; sub: string; text: string;
  /** Enquire on WhatsApp about this, or jump to a section for a fact. */
  action: { kind: "whatsapp"; name: string } | { kind: "jump"; label: string; to: SectionId };
}
/** ratio = photo width / height; pos / mpos = where the photo is anchored (like object-position) on desktop / phone. */
/** film = looping video for the room (image is its poster); push = slow GPU push-in on the photo, centred on its first dot; dwell = ms before the next room. */
interface Scene { id: string; label: string; image: string; film?: string; push?: boolean; dwell?: number; ratio: number; pos: [number, number]; mpos: [number, number]; spots: Spot[] }

const porcela = kitchenCollections[0]!;
const [wardrobes, vanities, credenzas] = beyondKitchen.cards;

const scenes: Scene[] = [
  {
    id: "kitchen", label: "Kitchen", image: hero, film: heroFilm, dwell: 12000, ratio: 1920 / 1080, pos: [50, 50], mpos: [52, 50],
    // The camera moves, so one dot only — placed where the island sits in both of the film's camera angles.
    spots: [
      { x: 52, y: 79, title: porcela.name, sub: porcela.chip, text: porcela.short, action: { kind: "whatsapp", name: porcela.name } },
    ],
  },
  { id: "wardrobe", label: "Wardrobe", image: wardrobe, push: true, dwell: 8000, ratio: 1024 / 1280, pos: [50, 40], mpos: [50, 45], spots: [{ x: 50, y: 40, title: wardrobes!.name, sub: "Sliding · swing-door · walk-in", text: wardrobes!.text, action: { kind: "whatsapp", name: wardrobes!.name } }] },
  { id: "vanity", label: "Vanity", image: vanity, push: true, dwell: 8000, ratio: 1024 / 1280, pos: [50, 60], mpos: [50, 55], spots: [{ x: 48, y: 62, title: vanities!.name, sub: "Bath vanity", text: vanities!.text, action: { kind: "whatsapp", name: vanities!.name } }] },
  { id: "credenza", label: "Credenza", image: commercial, push: true, dwell: 8000, ratio: 1024 / 1280, pos: [50, 75], mpos: [62, 70], spots: [{ x: 60, y: 72, title: credenzas!.name, sub: "Dining credenza", text: credenzas!.text, action: { kind: "whatsapp", name: credenzas!.name } }] },
];

const DWELL = 7000;

/* ── Hero ───────────────────────────────────────────────────────────────────── */
export function ViewerHero() {
  const frame = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [open, setOpen] = useState<{ i: number; style: CSSProperties } | null>(null);
  const [still, setStill] = useState(false);
  const scene = scenes[idx]!;

  useEffect(() => setStill(prefersReducedMotion()), []);
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 900);
    return () => window.clearTimeout(t);
  }, [prev]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const go = (i: number) => { if (i === idx) return; setPrev(idx); setIdx(i); setOpen(null); };
  const toggle = (i: number, dot: HTMLElement) => {
    if (open?.i === i) { setOpen(null); return; }
    const f = frame.current!.getBoundingClientRect(), d = dot.getBoundingClientRect();
    const x = d.left + d.width / 2 - f.left, y = d.top + d.height / 2 - f.top;
    const left = Math.max(12, Math.min(f.width - 332, x - 160));
    setOpen({ i, style: y > 300 ? { left, bottom: f.height - y + 22 } : { left, top: y + 22 } });
  };
  const spot = open ? scene.spots[open.i] : undefined;

  return (
    <section className="dark relative h-[100svh] min-h-[600px] overflow-hidden bg-background text-foreground">
      {scenes.map((s, i) => (
        <img key={s.id} src={s.image} alt="" aria-hidden loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full scale-110 object-cover blur-3xl brightness-[.5] transition-opacity duration-[1200ms] ${i === idx ? "opacity-100" : "opacity-0"}`} />
      ))}

      <div ref={frame}
        className="viewer-land absolute inset-x-3 md:inset-x-[4vw] top-[4.75rem] md:top-24 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-[4vh] overflow-hidden rounded-[22px] md:rounded-[30px] bg-[var(--brand-espresso-night)] ring-1 ring-[var(--brand-ivory)]/12 shadow-[0_50px_120px_-40px_rgba(0,0,0,.9)]">
        {prev !== null && <Room key={`out-${prev}`} scene={scenes[prev]!} still={still} className="scene-out-left" />}
        <Room key={scene.id} scene={scene} still={still} className={prev !== null ? "scene-in-right" : ""} onBackdrop={() => setOpen(null)} />

        {/* Shade for legible type */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/75 via-transparent to-transparent md:bg-gradient-to-t md:from-background/85 md:via-background/10 md:to-transparent" />

        {/* Dots sit above the shade, in the same photo-shaped box as the current room. */}
        {prev === null && (
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            <div style={coverStyle(scene)} className="room-cover absolute min-h-full min-w-full">
          {scene.spots.map((s, i) => (
            <button key={i} type="button" aria-label={`About ${s.title}`} aria-expanded={open?.i === i}
              onClick={(e) => { e.stopPropagation(); toggle(i, e.currentTarget); }}
              className="spot-pop pointer-events-auto absolute grid h-10 w-10 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-bronze)]"
              style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${500 + i * 160}ms` }}>
              <span className={`absolute h-8 w-8 rounded-full bg-[var(--brand-ivory)]/30 ${open?.i === i ? "" : "animate-ping [animation-duration:2.4s]"}`} />
              <span className={`relative h-3.5 w-3.5 rounded-full bg-[var(--brand-ivory)] ring-[5px] ring-[var(--brand-ivory)]/35 transition-transform duration-300 ${open?.i === i ? "scale-125" : ""}`} />
            </button>
          ))}
            </div>
          </div>
        )}

        {/* Copy: top on phones (clear of the dots), bottom-left on desktop */}
        <div className="pointer-events-none absolute inset-x-0 top-0 md:top-auto md:bottom-0 z-20 p-5 md:p-10 lg:p-12 md:pr-[38%] [&_a]:pointer-events-auto">
          <p className="rise eyebrow" style={{ animationDelay: "900ms" }}>{heroCopy.eyebrow}</p>
          <h1 className="font-exp mt-3 md:mt-4 text-[10.5vw] md:text-[clamp(2.6rem,4.6vw,5.4rem)] font-light leading-[0.95] tracking-[-0.01em]">
            <span className="mask"><span className="mask-inner" style={{ animationDelay: "1000ms" }}>{heroCopy.lines[0]}</span></span>
            <span className="mask"><span className="mask-inner italic text-steel-light" style={{ animationDelay: "1150ms" }}>{heroCopy.lines[1]}</span></span>
          </h1>
          <div className="rise mt-6 md:mt-8 flex items-center gap-6" style={{ animationDelay: "1400ms" }}>
            <Link {...jump("collections")} className="btn-primary">{heroCopy.primary} <span aria-hidden>→</span></Link>
            <Link {...jump("enquire")} className="hidden md:inline-flex text-[11px] uppercase tracking-[0.3em] link-line">{heroCopy.secondary}</Link>
          </div>
        </div>

        {/* Room progress: label + thin lines. Auto-advances; pauses while a card is open. */}
        <div className="absolute right-4 md:right-10 lg:right-12 bottom-4 md:bottom-10 lg:bottom-12 z-20 w-[min(15rem,45%)]">
          <p className="text-right text-[10px] uppercase tracking-[0.35em] text-foreground/70" aria-live="polite">
            <span className="tabular-nums text-detail">0{idx + 1}</span> — {scene.label}
          </p>
          <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Rooms">
            {scenes.map((s, i) => (
              <button key={s.id} type="button" role="tab" aria-selected={i === idx} aria-label={s.label} onClick={() => go(i)} className="group flex-1 py-2">
                <span className="relative block h-[2px] overflow-hidden rounded-full bg-foreground/25 transition-colors group-hover:bg-foreground/45">
                  {i < idx && <span className="absolute inset-0 bg-foreground" />}
                  {i === idx && (still ? <span className="absolute inset-0 bg-foreground" /> : (
                    <span key={`${s.id}-fill`} className="room-fill absolute inset-0 origin-left bg-foreground"
                      style={{ animationDuration: `${scene.dwell ?? DWELL}ms`, animationPlayState: open ? "paused" : "running" }}
                      onAnimationEnd={() => go((idx + 1) % scenes.length)} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </div>

        {spot && open && <SpotCard key={`${scene.id}-${open.i}`} spot={spot} image={scene.image} style={open.style} onClose={() => setOpen(null)} />}
      </div>
    </section>
  );
}

/** The photo inside a CSS "cover" box with the photo's own aspect ratio, so children can be placed in photo coordinates. */
const coverStyle = (scene: Scene) => ({ aspectRatio: String(scene.ratio), "--px": `${scene.pos[0]}%`, "--py": `${scene.pos[1]}%`, "--mx": `${scene.mpos[0]}%`, "--my": `${scene.mpos[1]}%` }) as CSSProperties;

function Room({ scene, still, className = "", onBackdrop }: { scene: Scene; still: boolean; className?: string; onBackdrop?: () => void }) {
  const alt = `${scene.label} by STELAARC (illustrative)`;
  return (
    <div className={`absolute inset-0 ${className}`} onClick={onBackdrop}>
      <div style={coverStyle(scene)} className="room-cover absolute min-h-full min-w-full">
        {scene.film && !still
          ? <video src={scene.film} poster={scene.image} autoPlay muted loop playsInline preload="auto" aria-label={alt} className="absolute inset-0 h-full w-full object-cover" />
          : <img src={scene.image} alt={alt} decoding="async"
              // Scaling around the dot keeps that point fixed, so the (unscaled) dot overlay stays on target.
              style={scene.push && scene.spots[0] ? { transformOrigin: `${scene.spots[0].x}% ${scene.spots[0].y}%` } : undefined}
              className={`absolute inset-0 h-full w-full object-cover ${scene.push && !still ? "room-push" : ""}`} />}
      </div>
    </div>
  );
}

function SpotCard({ spot, image, style, onClose }: { spot: Spot; image: string; style: CSSProperties; onClose: () => void }) {
  const thumb: CSSProperties = { backgroundImage: `url(${image})`, backgroundSize: "380%", backgroundPosition: `${spot.x}% ${spot.y}%` };
  const btn = "flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-espresso-deep)] px-4 py-3 text-[11px] uppercase tracking-[0.22em] text-[var(--brand-ivory)] transition-colors hover:bg-[var(--brand-bronze-ink)]";
  return (
    <div role="dialog" aria-label={spot.title} style={style}
      className="card-pop absolute z-30 w-[320px] max-sm:!left-3 max-sm:!right-3 max-sm:!top-auto max-sm:!bottom-20 max-sm:w-auto rounded-[20px] bg-[var(--brand-ivory)] p-4 text-[var(--brand-espresso-deep)] shadow-[0_30px_60px_-20px_rgba(15,11,8,.7)]">
      <div className="flex gap-3.5">
        <div aria-hidden className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-xl bg-[var(--brand-espresso-night)]" style={thumb} />
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="font-exp text-[1.4rem] leading-tight">{spot.title}</p>
          <p className="mt-1 text-[11px] leading-snug text-[var(--brand-taupe)]">{spot.sub}</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--brand-taupe)] hover:bg-[var(--brand-espresso-deep)]/10">✕</button>
      </div>
      <p className="mt-3 text-[14px] leading-relaxed text-[var(--brand-espresso-soft)]">{spot.text}</p>
      <div className="mt-4">
        {spot.action.kind === "whatsapp"
          ? <a href={whatsappLink(`Hi STELAARC, I'd like to know more about ${spot.action.name}.`)} target="_blank" rel="noopener noreferrer" className={btn}>Enquire on WhatsApp <span aria-hidden>→</span></a>
          : <Link {...jump(spot.action.to)} className={btn}>{spot.action.label} <span aria-hidden>→</span></Link>}
      </div>
    </div>
  );
}

/** How it works: the four steps, numbered. */
function Craft() {
  return (
    <section id="craft" aria-labelledby="vw-craft" className="blend-y px-6 md:px-12 py-24 md:py-32">
      <Reveal><p className="eyebrow">{factoryStory.eyebrow}</p></Reveal>
      <Reveal delay={80}><h2 id="vw-craft" className="font-exp mt-6 text-4xl md:text-6xl font-light leading-[1]">{factoryStory.title} <span className="em-accent">{factoryStory.accent}</span></h2></Reveal>
      <Reveal delay={140}><p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-foreground/75">{factoryStory.text}</p></Reveal>
      <ol className="mt-12 grid gap-4 md:grid-cols-4">
        {processSteps.map((p, i) => (
          <Reveal key={p.n} delay={i * 90}>
            <li className="h-full rounded-[22px] bg-background/70 p-6">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-foreground font-exp text-xl text-background">{p.n}</span>
              <h3 className="mt-5 text-xl font-medium">{p.t}</h3>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-foreground/75">{p.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ── Page body & footer ─────────────────────────────────────────────────────── */
export function ViewerSections() {
  return (
    <>
      <TrustBar />
      <MaterialSection />
      <SteelVsWood />
      <KitchenCollections />
      <BeyondKitchen />
      <Finishes />
      <Advantage />
      <Craft />
      <Faq />
      <Brochure />
      <CtaBand />
    </>
  );
}

export function ViewerFooter() {
  return (
    <footer id="studio" className="exp-viewer bg-background text-foreground px-6 md:px-12 pt-20 pb-10 border-t border-foreground/10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <FullLogo tone="light" className="h-16 w-auto" />
        <FooterLine className="font-exp text-3xl md:text-5xl font-light leading-none" />
      </div>
      <FooterColumns className="mt-14 grid gap-12 sm:grid-cols-2 md:grid-cols-[1fr_1fr_1.6fr]" />
      <FooterBottom />
    </footer>
  );
}

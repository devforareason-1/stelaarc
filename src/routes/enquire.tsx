import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import commercial from "@/assets/commercial.jpg";
import { PageHero, Reveal, meta } from "@/components/site";
import { isIndianMobile } from "@/lib/utils";
import { enquireCopy as copy, studioContact, whatsappLink } from "@/lib/content";

interface EnquireSearch { interest?: string; collection?: string }

export const Route = createFileRoute("/enquire")({
  validateSearch: (s: Record<string, unknown>): EnquireSearch => ({
    ...(typeof s["interest"] === "string" && (copy.interests as readonly string[]).includes(s["interest"]) ? { interest: s["interest"] } : {}),
    ...(typeof s["collection"] === "string" && s["collection"].length <= 80 ? { collection: s["collection"] } : {}),
  }),
  head: () => ({ meta: meta("Start a Project — STELAARC, Bengaluru", "Tell us about your kitchen, wardrobe or vanity. Call, WhatsApp or send an enquiry to the STELAARC studio in Bengaluru.") }),
  component: Enquire,
});

const schema = z.object({
  name: z.string().trim().min(2, copy.errors.name).max(100),
  phone: z.string().trim().refine(isIndianMobile, copy.errors.phone),
  email: z.union([z.literal(""), z.string().trim().email(copy.errors.email).max(255)]),
  interests: z.array(z.string()).min(1, copy.errors.interests),
});

const label = "text-[10px] uppercase tracking-[0.3em] text-steel";
const chip = (on: boolean) => `px-5 py-3 text-xs tracking-[0.12em] border transition-all duration-500 ${on ? "bg-foreground text-background border-foreground" : "border-steel/30 hover:border-foreground/60"}`;

function Enquire() {
  const search = Route.useSearch();
  // A collection from the URL is either one of the dropdown options or a named series (e.g. wardrobes).
  const preCollection = search.collection && (copy.collections as readonly string[]).includes(search.collection) ? search.collection : "";
  const preNote = search.collection && !preCollection ? `Interested in ${search.collection}.` : "";
  const [interests, setInterests] = useState<string[]>(search.interest ? [search.interest] : []);
  const [role, setRole] = useState("");
  const [channel, setChannel] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const toggle = (s: string) => setInterests((p) => {
    if (p.includes(s)) return p.filter((x) => x !== s);
    // "Not sure yet" excludes the specific choices and vice versa.
    return s === "Not sure yet" ? [s] : [...p.filter((x) => x !== "Not sure yet"), s];
  });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const r = schema.safeParse({ name: get("name"), phone: get("phone"), email: get("email"), interests });
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { errs[String(i.path[0])] ??= i.message; });
      setErrors(errs);
      document.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"], [data-field="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    const lines = [
      "Hi STELAARC, I'd like to start a project.",
      `Name: ${get("name")}`,
      `Phone / WhatsApp: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      get("location") && `Project location: ${get("location")}`,
      role && `I am a: ${role}`,
      `Interested in: ${interests.join(", ")}`,
      get("collection") && `Preferred collection: ${get("collection")}`,
      channel && `Reach me by: ${channel}`,
      get("message") && `About my space: ${get("message")}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
    window.scrollTo({ top: (document.getElementById("enquiry")?.offsetTop ?? 0) - 100, behavior: "smooth" });
  };

  const err = (k: string) => errors[k] && <span id={`${k}-err`} className="mt-2 block text-xs text-destructive">{errors[k]}</span>;

  return (
    <main>
      <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} accent={copy.hero.accent} intro={copy.hero.intro} image={commercial} />
      <section id="enquiry" className="px-6 md:px-12 py-24 md:py-36 grid md:grid-cols-12 gap-16">
        <aside className="md:col-span-4 space-y-12">
          <Reveal>
            <p className="eyebrow">Visit</p>
            <address className="mt-5 not-italic text-foreground/75 leading-relaxed">{studioContact.addressShort}</address>
            <a href={studioContact.directions} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] link-line">Get directions <span aria-hidden>→</span></a>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">Call / WhatsApp</p>
            <p className="mt-5 font-display text-3xl"><a href={`tel:${studioContact.tel}`} className="link-line">{studioContact.phone}</a></p>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-foreground/75 link-line">Message us on WhatsApp</a>
          </Reveal>
          <Reveal delay={200}>
            <p className="eyebrow">Email</p>
            <p className="mt-5 text-foreground/75"><a href={`mailto:${studioContact.email}`} className="link-line">{studioContact.email}</a></p>
          </Reveal>
        </aside>
        <div className="md:col-span-8">
          {sent ? (
            <div role="status" className="rise border border-steel/25 p-10 md:p-16">
              <p className="eyebrow">{copy.success.eyebrow}</p>
              <h2 className="font-display mt-6 text-4xl md:text-5xl">{copy.success.title}</h2>
              <p className="mt-6 max-w-xl text-foreground/75 font-light leading-relaxed">{copy.success.text}</p>
              <p className="mt-4 text-sm text-steel">Your details opened in WhatsApp — press send if you haven't. Or call us on <a href={`tel:${studioContact.tel}`} className="link-line">{studioContact.phone}</a>.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link to="/" hash="brochure" className="btn-primary">{copy.success.primary} <span aria-hidden>→</span></Link>
                <Link to="/collections" className="btn-ghost">{copy.success.secondary}</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-12">
              <div className="grid md:grid-cols-2 gap-10">
                <label className="block">
                  <span className={label}>Full name</span>
                  <input name="name" type="text" autoComplete="name" className="field" maxLength={100} aria-invalid={!!errors["name"]} aria-describedby="name-err" />
                  {err("name")}
                </label>
                <label className="block">
                  <span className={label}>Phone / WhatsApp <span className="normal-case tracking-normal">(required)</span></span>
                  <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className="field" maxLength={16} required aria-invalid={!!errors["phone"]} aria-describedby="phone-err" />
                  {err("phone")}
                </label>
                <label className="block">
                  <span className={label}>Email <span className="normal-case tracking-normal">(optional)</span></span>
                  <input name="email" type="email" autoComplete="email" className="field" maxLength={255} aria-invalid={!!errors["email"]} aria-describedby="email-err" />
                  {err("email")}
                </label>
                <label className="block">
                  <span className={label}>Project location</span>
                  <input name="location" type="text" className="field" maxLength={120} />
                </label>
              </div>
              <fieldset>
                <legend className={label}>I am a</legend>
                <div className="mt-5 flex flex-wrap gap-3">
                  {copy.roles.map((r) => <button type="button" key={r} onClick={() => setRole(role === r ? "" : r)} aria-pressed={role === r} className={chip(role === r)}>{r}</button>)}
                </div>
              </fieldset>
              <fieldset>
                <legend className={label}>Interested in</legend>
                <div className="mt-5 flex flex-wrap gap-3">
                  {copy.interests.map((s, i) => <button type="button" key={s} data-field={i === 0 ? "interests" : undefined} onClick={() => toggle(s)} aria-pressed={interests.includes(s)} className={chip(interests.includes(s))}>{s}</button>)}
                </div>
                {err("interests")}
              </fieldset>
              <label className="block max-w-md">
                <span className={label}>Preferred collection <span className="normal-case tracking-normal">(optional)</span></span>
                <select name="collection" defaultValue={preCollection} className="field cursor-pointer bg-background">
                  <option value="">Select a collection</option>
                  {copy.collections.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>
              <fieldset>
                <legend className={label}>How should we reach you?</legend>
                <div className="mt-5 flex flex-wrap gap-3">
                  {copy.channels.map((c) => <button type="button" key={c} onClick={() => setChannel(channel === c ? "" : c)} aria-pressed={channel === c} className={chip(channel === c)}>{c}</button>)}
                </div>
              </fieldset>
              <label className="block">
                <span className={label}>Tell us about your space <span className="normal-case tracking-normal">(optional)</span></span>
                <textarea name="message" rows={4} maxLength={1500} defaultValue={preNote} placeholder={copy.placeholder} className="field resize-none" />
              </label>
              <div>
                <button type="submit" className="btn-primary">{copy.submit} <span aria-hidden>→</span></button>
                <p className="mt-5 text-xs text-steel">{copy.under}</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}

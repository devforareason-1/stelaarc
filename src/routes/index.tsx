import { createFileRoute } from "@tanstack/react-router";
import { ExperienceSwitcher } from "@/components/demo/ExperienceSwitcher";
import { Landing } from "@/components/Landing";
import { meta } from "@/components/site";
import { shareCopy } from "@/lib/content";
import { resolveExperience, validateExperienceSearch } from "@/lib/experiences";

// ?experience=architectural|cinematic|editorial|immersive & preview=full|hero — invalid values fall back to defaults.
export const Route = createFileRoute("/")({
  validateSearch: validateExperienceSearch,
  head: () => ({ meta: meta("STELAARC — Steel Modular Kitchens & Wardrobes in Bengaluru", "Food-grade stainless and galvanised steel kitchens, wardrobes and vanities — waterproof, termite-proof and built to last 25+ years. 180+ finishes. Bengaluru.", shareCopy) }),
  component: Index,
});

function Index() {
  const { config, preview } = resolveExperience(Route.useSearch());
  return (
    <>
      <Landing experience={config.id} preview={preview} />
      <ExperienceSwitcher experience={config.id} preview={preview} />
    </>
  );
}

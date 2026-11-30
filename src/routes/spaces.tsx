import { createFileRoute, redirect } from "@tanstack/react-router";

// "Spaces" was replaced by "Collections" (copy deck v1.0). Keep old links working.
export const Route = createFileRoute("/spaces")({
  beforeLoad: () => { throw redirect({ to: "/collections/kitchens", replace: true }); },
});

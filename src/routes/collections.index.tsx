import { createFileRoute, redirect } from "@tanstack/react-router";

// "Collections" in the nav opens the kitchen collections; the sub-nav links wardrobes and vanities.
export const Route = createFileRoute("/collections/")({
  beforeLoad: () => { throw redirect({ to: "/collections/kitchens", replace: true }); },
});

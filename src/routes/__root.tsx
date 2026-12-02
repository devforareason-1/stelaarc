import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { MobileBar, MobileBarSpacer, SiteHeader, WhatsAppFloat, meta } from "../components/site";
import { notFoundCopy, shareCopy } from "../lib/content";
import { ExperienceFooter } from "../components/experiences";
import { Toaster } from "../components/ui/sonner";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <main className="dark relative flex min-h-[100svh] items-center overflow-hidden bg-background px-6 md:px-12 pt-32 pb-24 text-foreground">
      <div className="grain absolute inset-0 pointer-events-none" />
      <div className="relative max-w-3xl">
        <p className="eyebrow">{notFoundCopy.eyebrow}</p>
        <h1 className="font-display mt-8 text-5xl md:text-8xl leading-[0.95]">{notFoundCopy.title} <span className="em-accent">{notFoundCopy.accent}</span></h1>
        <p className="mt-8 max-w-lg text-lg font-light text-foreground/75">{notFoundCopy.text}</p>
        <Link to="/" className="btn-primary mt-12">{notFoundCopy.cta} <span aria-hidden>→</span></Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Each content route, / included, sets its own head() with meta(); all share one brand image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "STELAARC" },
      // Title, description and share image come from each route's head() via meta() in site.tsx,
      // so the 404 page gets the brand share preview from here.
      ...meta(shareCopy.title, shareCopy.description),
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;500;600&family=Manrope:wght@200;300;400;500&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("stelaarc-theme");document.documentElement.classList.toggle("dark",t!=="light")}catch(e){}` }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <SiteHeader />
      <Outlet />
      <ExperienceFooter />
      <MobileBarSpacer />
      <WhatsAppFloat />
      <MobileBar />
      <Toaster />
    </QueryClientProvider>
  );
}

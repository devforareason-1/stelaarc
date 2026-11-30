import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Plain TanStack Start + Vite setup. Plugin order matters: tailwind, paths, start, nitro, react.
// Never set ssr.external or resolve.external: the Cloudflare Worker has no runtime module
// resolution, so the build fails. Don't add asset compression; Cloudflare compresses at the edge.
export default defineConfig(({ command, mode }) => {
  const devBuild = command === "build" && mode === "development";
  return {
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // Bundled server entry -> src/server.ts (our SSR error wrapper).
        server: { entry: "server" },
        // Keep server-only code out of the client bundle.
        importProtection: { behavior: "error", client: { files: ["**/server/**"], specifiers: ["server-only"] } },
      }),
      // Build-only: emits the Cloudflare Worker that `npm run deploy` ships with wrangler.
      command === "build" && nitro({ preset: "cloudflare-module" }),
      viteReact(),
    ],
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
      dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
    },
    optimizeDeps: { include: ["react", "react-dom", "react-dom/client", "react/jsx-runtime", "react/jsx-dev-runtime"] },
    server: { host: "::", port: 8080 },
    ...(devBuild && {
      environments: { client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } } },
    }),
  };
});

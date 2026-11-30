# STELAARC — Architecture in Steel

Marketing site and concept showcase for STELAARC, a Bengaluru studio that designs, manufactures and installs stainless-steel interiors.

## Development

Requires Node.js and npm.

```sh
npm i
npm run dev -- --port 5321 --host 127.0.0.1
```

| Command | Purpose |
|---|---|
| `npm test` | Vitest suite |
| `npx tsc --noEmit -p .` | Typecheck |
| `npm run build` | Production build (Cloudflare Worker via nitro) |
| `npm run deploy` | Build and deploy to https://stelaarc.preview.forareason.in (needs `npx wrangler login`) |

## Built with

TanStack Start · React 19 · TypeScript · Tailwind CSS v4 · Vite · Cloudflare Workers

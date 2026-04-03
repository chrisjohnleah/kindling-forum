# Kindling Forum

MIT-licensed forum software for the edge.

Kindling Forum is aiming at the same problem space as phpBB, NodeBB, and Flarum, but with a modern deployment model: TypeScript, Astro integration, edge-friendly runtime boundaries, and Cloudflare as the first target instead of the only target.

> **Status:** early scaffold. The goal is to build the right architecture first, then the forum features on top of it.

## Repository layout

- `kindling-forum` — the forum software itself
- `kindling-site` — the separate marketing/docs site

## Product direction

Kindling Forum should be:

- **open source and MIT licensed**
- **Cloudflare-first** for the earliest production path
- **edge-portable** so it is not locked to one provider
- **Astro-native** so forums can live inside content sites and product sites
- **TypeScript-first** across the stack
- **progressively enhanced** instead of SPA-required

## Why this exists

Traditional forum software assumes long-running servers, PHP apps, or Node processes. That makes hosting, scaling, and performance more complex than it needs to be for many communities.

Kindling Forum is intended to feel more like:

- installable forum software
- embeddable into an Astro site
- deployable on edge/serverless infrastructure
- still portable enough to run outside Cloudflare over time

## Cloudflare-first, not Cloudflare-locked

The initial implementation is expected to map cleanly to Cloudflare services:

- **D1** for SQL storage
- **R2** for uploads and attachments
- **KV** for cache/session-style data where appropriate
- **Durable Objects** for real-time coordination and presence
- **Workers** for runtime execution

But the architecture should keep these concerns behind adapters so the project can later support alternatives:

- SQLite, libSQL, PostgreSQL
- local filesystem or S3-compatible storage
- Redis-style cache/session backends
- WebSocket or polling fallbacks for real-time features
- Node, Bun, or other host runtimes where Astro can be deployed

## Technical principles

### 1. Web-standard runtime APIs first

Core code should prefer `Request`, `Response`, `fetch`, `URL`, `crypto`, streams, and other portable web APIs wherever possible. That keeps the core edge-friendly and reduces Node-only assumptions.

### 2. Adapter boundaries for infrastructure

Provider-specific concerns should stay in dedicated packages and adapters. The forum engine should not care whether storage comes from D1, Postgres, or SQLite.

### 3. Astro integration over app lock-in

Kindling Forum should integrate into Astro instead of forcing users into a separate monolith. The forum can be one part of a broader site.

### 4. Server rendering first

Default UX should work with server rendering and progressive enhancement, with client JavaScript added where it clearly improves the experience.

### 5. Local development should stay simple

Even if production starts on Cloudflare, local development should be able to run with plain TypeScript plus simple adapters such as SQLite and local files.

## Near-term build plan

1. **Core forum primitives**
   - boards, threads, posts, users, roles, moderation actions
2. **Astro integration**
   - routes, rendering hooks, theming surface, admin mounting points
3. **Cloudflare adapter**
   - D1, R2, KV, Durable Objects, Worker runtime integration
4. **Portable adapters**
   - SQLite/libSQL/Postgres and S3-compatible storage paths
5. **Plugin and theme surface**
   - extension points without hard-coding the whole product

## Current scaffold

```text
packages/
  core/         Astro integration, APIs, forum engine
  auth/         Authentication package
  admin/        Admin panel package
  cloudflare/   Cloudflare-specific adapter package
```

## Example shape

```typescript
// astro.config.mjs
import kindling from "kindling/astro";
import { d1 } from "kindling/db";

export default defineConfig({
	integrations: [kindling({ database: d1() })],
});
```

## Development

```bash
git clone https://github.com/chrisjohnleah/kindling-forum.git
cd kindling-forum
pnpm install
pnpm build
```

## License

[MIT](LICENSE)

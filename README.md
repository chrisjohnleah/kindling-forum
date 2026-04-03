# Kindling

Forum software at the edge. Built on [Astro](https://astro.build/) and [Cloudflare](https://www.cloudflare.com/).

Kindling takes what made phpBB, NodeBB, and Flarum great — rich discussion threads, moderation, user reputation — and rebuilds it on serverless, type-safe foundations. No PHP, no Node.js server to manage. Just deploy your Astro site and you have a full forum running on Cloudflare's global edge network.

> **Status:** Early development. Not yet usable — watch/star for updates.

## Why Kindling?

**Traditional forum software is stuck in the server era.** phpBB needs PHP hosting. NodeBB needs a Node.js server and Redis. Flarum needs PHP and MySQL. All of them require you to manage, scale, and pay for infrastructure as your community grows.

**Kindling runs on Cloudflare's free tier.** D1 for the database, R2 for file uploads, Workers for compute. Your forum runs in 300+ data centers worldwide with zero cold starts and zero server management. Scale from 10 users to 100,000 without changing a thing.

**Built as an Astro integration.** Add Kindling to your Astro config and you get a complete forum: discussion boards, user profiles, authentication, moderation tools, and an admin panel. Your forum is just another part of your Astro site — same codebase, same deploy.

```typescript
// astro.config.mjs
import kindling from "kindling/astro";
import { d1 } from "kindling/db";

export default defineConfig({
  integrations: [kindling({ database: d1() })],
});
```

## Planned Features

**Discussions** — Categories, threads, posts. Rich text editing via TipTap with Portable Text storage. Pinned topics, locked threads, polls.

**Users** — Profiles, avatars, reputation/karma, activity feeds. Passkey-first auth (WebAuthn) with OAuth and magic link fallbacks.

**Moderation** — Role-based permissions (Admin, Moderator, Member). Report queue, user warnings, IP bans, content filters.

**Real-time** — Live thread updates, typing indicators, online presence. Powered by Durable Objects and WebSockets.

**Search** — Full-text search (FTS5) across threads, posts, and users.

**Notifications** — In-app and email notifications for replies, mentions, and moderation actions.

**Plugins** — Extensible via a `definePlugin()` API with lifecycle hooks, sandboxed execution on Cloudflare.

**Themes** — Customizable via Astro components and CSS. Ship with a clean default theme.

## Architecture

Kindling follows the same architectural approach as [EmDash](https://github.com/emdash-cms/emdash):

- **Astro integration** — not a standalone app, but a plugin for your Astro site
- **Cloudflare-first** — D1 (database), R2 (storage), Workers (compute), Durable Objects (real-time)
- **Portable abstractions** — Kysely for SQL, S3 API for storage — works with SQLite, PostgreSQL, or local files too
- **TypeScript monorepo** — pnpm workspaces, shared tooling

```
packages/
  core/           Astro integration, APIs, forum engine
  auth/           Authentication (passkeys, OAuth, magic links)
  admin/          Admin panel UI
  cloudflare/     Cloudflare adapter (D1, R2, Durable Objects)
  plugins/        First-party plugins (polls, reactions, badges, etc.)
  create-kindling/  npm create kindling scaffolding

templates/        Starter templates
docs/             Documentation
```

## Portable Platforms

| Layer    | Cloudflare         | Also works with                        |
| -------- | ------------------ | -------------------------------------- |
| Database | D1                 | SQLite, Turso/libSQL, PostgreSQL       |
| Storage  | R2                 | AWS S3, any S3-compatible, local files |
| Sessions | KV                 | Redis, file-based                      |
| Realtime | Durable Objects    | WebSocket server, polling fallback     |

## Development

```bash
git clone https://github.com/chrisjohnleah/kindling-forum.git && cd kindling-forum
pnpm install
pnpm build
```

## License

[MIT](LICENSE)

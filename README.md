# M Atlas

M Atlas is a bilingual (English and Mongolian) illustrated field guide in two volumes: **Birds** (`/`) and **Myths** (`/myths`). Each specimen plate displays an interactive 3D GLB model built with Three.js alongside traits, habitat notes, an era timeline, and close-up details.

Readers can **Drag** to orbit a specimen with inertia, **Scroll** (or pinch / press `+` and `−`) to zoom, **Turn** in quarter steps or a full `360°` sweep, and **Expand** the plate for a focused view in either day or dusk lighting. Individual plates can be linked directly with `?specimen=<id>` (for example, `/?specimen=kingfisher` or `/myths?specimen=phoenix`). Field notes live under `/notes`, with static editorial, contact, and legal pages sharing the same shell.

## Stack

- **Frontend:** React 19, Vite 8, React Router 7, Three.js (`0.170.0`), Tailwind CSS 4, Motion
- **Server:** Express 4, Helmet, `express-rate-limit`, Zod
- **Database:** PostgreSQL (`pg`) in production, or local SQLite (`DB_PATH`) when `DATABASE_URL` is unset
- **Language:** TypeScript / ES modules on Node.js `>=22.18`

## Quick Start

Requires Node.js `>=22.18`.

```bash
npm install
npm run dev
```

The development server listens on port `3000` (or `PORT`). Copy `.env.example` to `.env` if you need to override defaults locally.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express + Vite development server (`tsx server.ts`) |
| `npm run build` | Build the production frontend bundle into `dist/` |
| `npm start` | Start the production server (`node server.ts`) |
| `npm run preview` | Preview the built frontend with Vite |
| `npm run clean` | Remove `dist/` and `server.js` |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run check:i18n` | Check EN/MN key parity and Cyrillic coverage |
| `npm run db:check` | Verify database connectivity and schema |
| `npm run media:probe` | Probe remote media availability |
| `npm run media:models` | Optimize GLB model files |
| `npm run media:images` | Optimize specimen images |
| `npm run media:footer` | Optimize footer media assets |
| `npm test` | Run the Node test suite (`tests/*.test.mjs`) |

## Environment Variables

Configure values in your host environment (never commit real secrets or addresses to git).

| Name | Meaning |
| --- | --- |
| `PORT` | HTTP port the Express server binds to |
| `NODE_ENV` | Runtime mode (`development` or `production`) |
| `APP_URL` | Public address of the site |
| `DATABASE_URL` | PostgreSQL connection string; leave unset to use local SQLite |
| `PG_CA_CERT` | Optional PEM CA certificate for PostgreSQL TLS verification |
| `DB_PATH` | File path for the local SQLite database file |
| `VITE_ASSET_MODE` | Asset source mode: remote CDN URLs or local files under `public/` |
| `VITE_MEDIA_BASE` | Optional HTTPS base URL (no trailing slash) for the external media repository |
| `VITE_CONTACT_EMAIL` | Optional public contact e-mail address shown on the contact page and menu |

## Media Loading

Core specimens (`hoopoe`, `kingfisher`, `phoenix`, `kraken`) load directly from configured remote URLs (or local files under `public/` when `VITE_ASSET_MODE=local`).

Additional specimens that reference the external media repository (`VITE_MEDIA_BASE`) are marked with `needsMediaBase: true` in `src/content/specimens.js`. When `VITE_MEDIA_BASE` is unset (or not a valid `https://` address), those specimens and any category backed only by them remain hidden across the viewer, tabs, search, collections, contact selector, and server route checks. Deep links to a hidden specimen open the first visible specimen of that volume. Setting `VITE_MEDIA_BASE` to a valid `https://` repository URL restores them without code changes.

Draco decoding assets live in `public/draco/gltf/` (`draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js`).

## Folder Map

```text
db/             SQL schemas for PostgreSQL and SQLite
docs/           Asset, model credit, and data references
functions/      Express app factory, API handlers, schemas, route list, repositories
public/         Static runtime files (Draco decoder)
scripts/        Validation and media optimization scripts
src/
  app/          App shell, routing, layout, theme hook
  components/   Shared shell components (menu sheet, language toggle, footer, icons)
  content/      Specimens, categories, volumes, field notes, brand, asset helpers
  features/     3D atlas viewer, scene, framing, controls, search, styles
  i18n/         English and Mongolian copy
  pages/        About, Notes, Collection, Contact, Legal, and 404 pages
tests/          Unit and server integration tests
server.ts       Server entry point
```

## Database Tables

The database stores only visitor form submissions. Static atlas content lives in code under `src/content/` and `src/i18n/`.

- `contact_messages`: contact form submissions (`request_id`, `full_name`, `email`, optional `phone`, `topic`, optional `specimen_id`, `message`, `consent_given`, `status`, `created_at`).
- `newsletter_subscribers`: field-notes signups (`email`, `locale`, `created_at`).

## API Endpoints

- `GET /api/health` — Returns `200 { ok: true }` when the database is ready, or `503 { ok: false, code: "unavailable" }` otherwise.
- `POST /api/contact` — Validates and stores a contact form submission. Rate-limited per client. Includes a hidden `"website"` honeypot field that silently accepts and discards automated submissions.
- `POST /api/newsletter` — Validates and stores a newsletter subscription. Rate-limited per client.

## Deploying on Render

1. Create a Render **Web Service** pointing at this repository.
2. Set the **Build Command** to:
   ```text
   npm ci && npm run build
   ```
3. Set the **Start Command** to:
   ```text
   npm start
   ```
4. Set the **Health Check Path** to `/api/health`.
5. Configure environment variables in Render's **Environment** tab.

Without `DATABASE_URL`, submissions are written to a local SQLite file (`DB_PATH`), which is wiped on each deploy and restart. Render's free web services also sleep after a period of inactivity and wake on the next request.

## Documentation

- [Asset Guide](docs/ASSETS.md)
- [3D Model Credits](docs/CREDITS.md)
- [Data & Privacy Reference](docs/DATA.md)

# backwark-landing

Public marketing site for **backwark.com**.

Static Vite build intended for **Cloudflare Pages** (Pages project and DNS are owned elsewhere — do not configure them from this repository).

Brand assets and copy cues come from `backwark-docs/brand/`.

## Cloudflare Pages settings

Use these values when creating or updating the Pages project (do not change DNS or Access from this repo).

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None (or Vite) |
| Build command | `pnpm install --frozen-lockfile && pnpm run build` |
| Build output directory | `dist` |
| Root directory | `/` (repository root) |
| Node.js version | `22` (set via Pages environment variable `NODE_VERSION=22`, or the dashboard Node version field) |
| Custom domains | `backwark.com`, `www.backwark.com` |

### Environment variables (Pages → Settings → Environment variables)

| Variable | Production value | Notes |
| --- | --- | --- |
| `NODE_VERSION` | `22` | Ensures the build image uses Node 22. |
| `PUBLIC_GA4_MEASUREMENT_ID` | `G-FGV34K971L` | Vite public env. **Production value is set by Joel as a Cloudflare Pages environment variable** — do **not** hardcode it into the repo or build config. When empty (local default), the site ships **no** GA4 / gtag code and no analytics cookie banner. When set, gtag loads **only after** the visitor accepts the cookie banner. |

Also available locally as the same name in `.env` / `.env.local` (see `.env.example`). Equivalent Vite-style name `VITE_GA4_MEASUREMENT_ID` is **not** used; prefer `PUBLIC_GA4_MEASUREMENT_ID`.

Equivalent npm build form: `npm ci && npm run build` (prefer pnpm; lockfile is `pnpm-lock.yaml`).

### Direct upload alternative (if Git integration fails)

Build locally, then deploy the `dist` folder with Wrangler (requires Cloudflare account auth; still do not change DNS from this repo):

```bash
pnpm install --frozen-lockfile
pnpm run build
npx wrangler pages deploy dist --project-name=backwark-landing
```

Adjust `--project-name` to match the Pages project name created in the Cloudflare dashboard. For a one-off production publish you can add `--branch=main` when the CLI asks for a deployment branch.

## Analytics (consent-gated)

- Cookie banner appears only when `PUBLIC_GA4_MEASUREMENT_ID` is non-empty at build time.
- Accept → load `gtag` / GA4. Decline or dismiss path → no gtag.
- Consent stored in `localStorage` key `bw_cookie_consent` (`accepted` | `declined`).

## Local

```bash
pnpm install
pnpm run lint
pnpm run test
pnpm run build
pnpm run dev   # http://127.0.0.1:4310
```

Optional: copy `.env.example` to `.env.local` and set `PUBLIC_GA4_MEASUREMENT_ID` to exercise the banner locally.

## CI

Pull requests and pushes to `main` run an inline Actions workflow (lint / typecheck / test / build). The gate mirrors `backwark/platform-ci` `pr-validate` steps; it is inlined because this public repo cannot call private reusable workflows without extra Actions access.

## Links

- App: https://app.backwark.com
- Docs: sibling `backwark-docs`

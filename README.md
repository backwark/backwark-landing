# backwark-landing

Public marketing site for **backwark.com**.

Static Vite build intended for **Cloudflare Pages** (Pages project and DNS are owned elsewhere — do not configure them from this repository).

Brand assets and copy cues come from `backwark-docs/brand/`.

## Pages build settings

| Setting | Value |
| --- | --- |
| Build command | `pnpm install --frozen-lockfile && pnpm run build` |
| Output directory | `dist` |
| Node | `22` |

Equivalent npm form: `npm ci && npm run build` (prefer pnpm; lockfile is `pnpm-lock.yaml`).

## Local

```bash
pnpm install
pnpm run lint
pnpm run test
pnpm run build
pnpm run dev   # http://127.0.0.1:4310
```

## CI

Pull requests and pushes to `main` run `backwark/platform-ci` `pr-validate` (lint / typecheck / test / build) pinned by commit SHA.

## Links

- App: https://app.backwark.com
- Docs: sibling `backwark-docs`

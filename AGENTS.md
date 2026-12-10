# Agent instructions — backwark-landing

1. Public marketing site for `backwark.com`. Keep English copy.
2. Follow brand tokens and assets from `backwark-docs/brand/`; do not invent a parallel palette or mark.
3. Static Vite build for Cloudflare Pages (`npm`/`pnpm` `build` → `dist/`). Do not configure Cloudflare, DNS, or Pages from this repository.
4. No secrets in the frontend bundle. No Harbor publish from this repo.
5. Keep CI inlined while the repo is public and `platform-ci` stays private.

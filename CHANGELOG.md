# Changelog

All notable changes to this project are documented in this file.

## 0.4.0 — 2026-12-11

### Added

- Landing internationalization for English, Spanish, French, Italian, and Portuguese: hero, primary navigation CTAs, footer tagline, cookie banner labels, and document title/description.
- Header language switcher (globe, flag, and native language name) with preference stored in cookie `bw_lang` (`Domain=.backwark.com` on production hosts, `localStorage` fallback).

### Changed

- Version aligned with Backwark portal v0.4 release track.

## 0.1.4 — 2026-12-11

### Added

- Shared consent cookie `bw_cookie_consent` with `Domain=.backwark.com`, Path=/, Secure, SameSite=Lax, ~6 months. localStorage remains fallback and migrates into the cookie when present.

### Changed

- Cookie banner copy polished so the full preference text stays readable on desktop; privacy wording is neutral until a dedicated privacy page exists.

## 0.1.3 — 2026-12-11

### Fixed

- GA4 `gtag` shim now pushes the `Arguments` object into `dataLayer` (regular function, no rest params). Rest-params Array broke `g/collect` after Accept even though `gtag.js` loaded.

## 0.1.2 — 2026-12-11

### Changed

- Documented production `PUBLIC_GA4_MEASUREMENT_ID` (`G-FGV34K971L`) in README. Value remains a Cloudflare Pages env var set by Joel — not hardcoded into the build.

## 0.1.1 — 2026-12-11

### Added

- Consent-gated Google Analytics 4: cookie banner; `gtag` loads only after Accept.
- Build-time env `PUBLIC_GA4_MEASUREMENT_ID` (Vite `envPrefix` includes `PUBLIC_`). When empty, no GA4 scripts and no banner (default until a GA4 property exists).
- README Cloudflare Pages section: build command, output directory, Node 22, env vars, custom domains `backwark.com` + `www.backwark.com`, and `wrangler pages deploy` direct-upload fallback.
- `.env.example` documenting `PUBLIC_GA4_MEASUREMENT_ID`.

## 0.1.0 — 2026-12-11

### Added

- Initial public marketing landing for `backwark.com`.
- Vite static site using Backwark brand tokens, lockups, favicons, OG images, and product mockups.
- Inline GitHub Actions CI (lint / typecheck / test / build); mirrors `platform-ci` `pr-validate` without calling the private reusable workflow.
- README with Cloudflare Pages build command and `dist` output directory.

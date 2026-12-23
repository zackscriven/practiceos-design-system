# AGENTS.md

Guidance for AI agents and contributors working in this repository.

## What this is

The standalone PracticeOS design system. It replaces an earlier brand system, which is an archive. Never import from it, link to it from product copy, or restore anything it retired (see `docs/migrating-to-practiceos.md`).

## Source of truth

| Edit this | Never edit this by hand |
|---|---|
| `tokens/tokens.json` | `tokens/tokens.css` |
| `components/src/*.jsx`, `components/bundle.css` | `components/bundle.js` |
| `config/plans.example.json` | `config/plans.js` |
| `components/*/preview.html` and `README.md` | `gallery/index.html`, `index.html`, `vendor/` |

After any change, run `npm run build && npm run check`. Commit the generated files with the change.

## Rules

- **Voice and look:** follow `docs/brand-book.md`. Ink is the default theme; Paper is for long reading. No gradients, glows, dotted grids or emoji. The only serif-free italic is the `aside`, at most one line per page.
- **The customer word is "minutes".** Never "tokens" or "credits" in anything a customer reads. "Fair use" appears only in the Terms; the product word is "pace".
- **No real prices in components, previews or templates.** Use `$XX`. Prices live in `config/plans.example.json`, grouped by product family. They are page copy: never change billing or checkout from this repository.
- **No real client or personal data** in demo fixtures, previews or screenshots. Use case labels and invented names at `yourpractice.com`.
- **One focused window, one primary button per window,** layer glyph on every window, no traffic-light dots.
- **Private Practice Collective LLC** appears only in the footer fine print, legal pages and `LICENSE`.
- **Do not publish business-sensitive figures:** no vendor costs, markups, margins or internal pass-through rates.
- **The tribute is fixed in scope.** `components/InMemory`, `docs/tribute-adam-robinson.md` and the credits in the docs may name Adam Robinson and MoltSets. Nothing else may. Keep it factual and brief, add no third-party logo, quote or imagery, and make no claim of affiliation. If anyone connected to the people named asks for a change, make it.

## Conventions

- Components are plain React 18 on `window.React`, no imports from packages. Keep them dependency-free.
- Every new component gets `components/<Name>/README.md`, a `preview.html` whose first line is a `@dsCard` comment, and an entry in `components/index.d.ts`.
- Use tokens, never hex values, except in `assets/logos/` where the colours are fixed.
- Legal pages are scaffolds. Never present them as final or as legal advice.

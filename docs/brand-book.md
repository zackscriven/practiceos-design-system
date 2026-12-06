PracticeOS is one visual system for everything the product makes: the sales site, the app, docs, decks, social and email. It is dark-first, calm and readable, and it is built from one idea: **the mark is a framed desk with three layers on it, so the product is a framed desk with windows on it.**

## One brand

- Call the product **PracticeOS**, one word. Name offers as "PracticeOS Growth System" and "PracticeOS Content Engine".
- Put the operating company's legal name in fine print, legal pages and invoices only. Never in a headline or lockup.
- Use only the logo assets in `assets/logos/`, or the `Logo` component in a UI.

This system is standalone. It replaces the earlier Private Practice Collective design system, and nothing here depends on it. See [migrating-from-ppc.md](migrating-from-ppc.md) if you are moving over.

**Inherited, and still ours.** Plum, Peach, Mauve and Soft Blush. The peach-framed soft square (the family gene). Nunito. The voice and every ban below.

## The idea: a desk inside the frame

The mark is an ink soft square with a peach inner frame and three stacked bars. The interface uses that literally:

- **The desk** is the app's ground (`desk`), inset `space-3` from the viewport, and bordered by one peach hairline at `radius-xl`: you work inside the mark.
- **Windows** are the products. Each is a soft square (`window`, `radius-lg`) and, when focused, gets its own peach inner frame (`frame-focus`, inset `space-1`, `radius-frame`).
- **The three bars are the three layers**, and every window belongs to one. The `LayerGlyph` in its title bar lights that bar:

| Layer | Colour token | Windows |
|---|---|---|
| Human | `layer-human` (Peach) | Weekly Call, Start here, Resources, Talk to a person |
| System | `layer-system` (Iris) | Content Engine, Growth System, Launch, Paid Ads, API and MCP |
| Foundation | `layer-foundation` (Plum) | Practice Core, Billing, Account |

- **Product chips** use the grammar of the OS chip in the wordmark: a plum soft square, a peach inner frame when open, and a mono monogram (`CE`, `GS`, `API`). They are the product icons.
- The sales site uses the same windows, live, in its hero (`LiveDesk`). The sales site doesn't describe the app; it shows the app.

## Content fundamentals

Voice: **calm, practical, human, confident, quietly premium.** We write for people who run a practice and want it to grow: therapists, consultants, specialists, integrators.

- Use sentence case everywhere. Caps live only in mono kickers and status words, always letter-spaced (`USAGE · THIS PERIOD`).
- Say "you" to the reader and "we" for the company. Product copy never speaks in one founder's first person.
- Write short declaratives, often in pairs: "Free minutes never expire. Your plan adds a monthly grant."
- Lead with the thing, not the feature list: "Send a recording. Get clips back."
- Use the metering words exactly: **minutes** (the one unit), **finished work**, **nothing made, nothing charged**, **pace**, **cooldown**, **yours to keep**, **plan grant**. Never say "tokens" or "credits" to a customer. "Fair use" appears only in the Terms as the legal name for pace.
- Name a button by its verb: "Add minutes", "See plans", "Choose plan", "Talk to a person", "Let's begin".
- No emoji, no exclamation marks in headlines, no hype punctuation.
- **Banned:** "Revolutionary", "Disruptive", "Hack your practice", "Guaranteed growth", unqualified "HIPAA-compliant", any clinical outcome claim, anything implying we provide therapy, diagnosis or medical care, invented stats or client numbers, and real prices in design-system assets (use `$XX` placeholders; live prices come from plan config).
- **Proof is only what can be shown publicly.** When there is no provable number, use mechanics that are true by definition (`ProofStrip`: "MIN", "$0 if nothing is made", "30% referral commission").
- **Privacy:** log work against a case label or client ID, never a name with clinical detail. Demo, example and screenshot data never contain real client information.

Good lines to reuse: "Your practice's growth, on one desk." · "Charged only for finished work. Free when nothing was made." · "Pace keeps the system quick for everyone. Waiting is never charged." · "Built for people who would rather be doing the work."

## Visual foundations

### Colour

- **Two themes.** `ink` is the default for the app, the sales site, pricing, decks and social. `paper` is for long reading: Terms, Privacy, docs articles, printable receipts and invoices, and an optional light mode in the app. Set the theme with `data-theme` on `<html>`.
- On Ink, keep the mix near 75% `desk`, 12% `window`, 8% text, 5% `signal` and `accent` together.
- `signal` is the only interactive colour: links, the primary button, the current tab, live states, charged usage. Text on a signal fill is `on-signal`, never literal white.
- `accent` (Peach) is for frames, thin rules, the human layer and "Talk to a person". On Paper it is decorative only; never let it be the sole cue there.
- Separate surfaces with `hairline` first. Controls that must be seen use `control-line` (3:1). Wells (`well` plus a `hairline` ring) recess numbers, charts and code inside a window.
- Errors use `status-alert`, always with a word. `status-attention` (Peach on Ink) marks near-limit and pending, always with a word.
- Never use gradients (a range input's hard-stop fill is the one functional exception), glows, textures, patterns or a dotted grid. The desk is flat.

### Type

- **Nunito** carries everything human. Use `display-xl` once per page for the hero, `display-lg`/`display-md` for section heads, `heading` and `title` inside windows, and `body` (600) for UI copy. Use `reading` (500) for long text on Paper.
- **Spline Sans Mono** is the system voice. Use `kicker` for labels and status words, `label` for units, balances and paths, `data` for tables of numbers (tabular figures), and `code` for requests and keys.
- Numbers are the heroes: `metric` (Nunito 800, proportional figures) annotated in mono (`412` `MIN`).
- **Nunito italic** (`aside`) is the human signature: at most one line per page, set beside a peach rule. Never a headline, and never in the app chrome.

### Shape, space, depth

- Radii come from the mark: `radius-xl` for the desk frame and hero stage, `radius-lg` for windows and cards, `radius-frame` for the inner focus frame, `radius-md` for buttons, inputs, wells and chips, and `radius-pill` for meters and the bar motif.
- Bullets, status pips and meter fills are short pills (12×4). They are the mark's bars in miniature, so never use round dots.
- Spacing is on a 4px base (`space-1` to `space-9`). Windows snap to an 8px grid while dragging.
- Hairlines first, shadow second. Only windows cast a shadow (`shadow-window`; `shadow-lift` while dragged); popovers use `shadow-menu`. On Ink a shadow is dark depth for overlap, never a coloured glow.

### Motion and states

- Fade colour and opacity in 120–200ms with an ease. Windows appear in place: no zoom, no bounce, no parallax. Honour `prefers-reduced-motion`.
- Hover washes with `hairline` or steps `signal` to `signal-strong`. Keyboard focus is a solid 2px `focus-ring` with a 2px gap, on every control. The focused window adds `frame-focus`. Disabled is 45% opacity and never the only explanation: say why ("Choose a plan first").

## The window system

The parts have fixed names: **Desk**, **Frame**, **Layer bar** (top), **Stack** (left rail), **Window**, **Command line** (bottom), **Pace**, **Minutes**. The full behaviour lives in [interface-spec.md](interface-spec.md). The short rules:

- Every product window has the same three tabs: **Usage · Plans · How it works** (`ProductPanels`). Usage always says what is charged and what is free, and always ends with the way up (`PlanStrip`). The Content Engine adds a free **Studio** tab in front: exploring is free, and only render, export and download cost minutes.
- One primary button per window.
- Title bars hold the layer glyph, the title, the route in mono, and three controls: tuck (one bar), fill, close. There are no traffic-light dots.
- Every way to buy more is one click away: the Minutes chip in the layer bar, the plan strip in each Usage tab, and the Plans tab.
- The command line does both jobs, questions and commands. "Talk to a person" sits beside it in Peach, because that is the human layer.

## Ours, not borrowed

The pattern we learned from (a desktop of product windows, usage burn, a rate-limit ladder) is common, and we studied it in the open: see [the tribute](tribute-adam-robinson.md). We took the interface pattern and the usage logic, nothing else. The look must be ours. Use this mapping and never the left column:

| Seen elsewhere | PracticeOS does this instead |
|---|---|
| Dark canvas with a dotted grid | A flat ink desk inside one peach frame: the mark at full size |
| Red, yellow and green window dots | Layer glyph on the left; tuck, fill and close as soft-square controls on the right |
| Dashed outline on the focused window | The peach inner frame, inset 4px |
| Pixel icons in a dock | Product chips in the OS-chip grammar, grouped by layer |
| "Tokens", "credits", a "FAIR USE 18%" pill | Minutes everywhere; a **Pace** chip that turns into **Cooldown** |
| A terminal bar plus a separate chat bubble | One command line, plus "Talk to a person" in Peach |
| `// comment` headings | Mono kickers: `USAGE · THIS PERIOD` |
| A console-styled hero with a LIVE badge | The real desk, draggable, inside the frame |
| Competitor logos in comparison tables | Our own words; never another company's name, logo or copy |

## Iconography

- There is no icon font. Product identity comes from **chips**, and layer identity from the **layer glyph**.
- UI affordances use the ten-icon in-house set in the `Icon` component (tuck, fill, restore, close, copy, check, menu, down, out, search), drawn on a 16px grid with a 1.75 stroke from bars and soft squares. Draw any new icon the same way. No third-party icon set, no emoji, no unicode characters as icons.
- Prefer words to icons wherever space allows ("Menu", "Table", "Copy key ID" as the accessible name).
- Logos are in `assets/logos/`. Their wordmark text needs Nunito and Spline Sans Mono loaded; inside a UI use the `Logo` component, which renders the lockup inline.

## Accessibility

- Every text token meets 4.5:1 on the grounds its usage note names, in both themes. Marks, control borders and focus rings meet 3:1.
- The keyboard can do everything a pointer can. `/` focuses the command line. A focused title bar moves its window with the arrow keys (8px, or 32px with Shift). Tabs move with Left and Right. Charts read day by day with the arrow keys and offer a table view.
- Below 768px there are no free-floating windows: each opens as a full-height sheet, and the Stack becomes a bottom bar.

## Using this system

- Load `tokens/tokens.css`, `components/bundle.css`, React 18 and `components/bundle.js`. The components are on `window.PracticeOS`.
- Fonts are in `fonts/` and declared in `tokens.css`: Nunito (variable, upright and italic) and Spline Sans Mono (variable). They are OFL-licensed.
- `PracticeOS.demo` holds sample fixtures for previews and templates. Never ship it in production.
- Read [interface-spec.md](interface-spec.md) before building a screen, and [metering-and-pricing.md](metering-and-pricing.md) before showing a number.

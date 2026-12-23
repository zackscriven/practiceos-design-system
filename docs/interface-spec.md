# Interface spec

PracticeOS has two faces on one brand: the **site** sells the system, and the **app** is the system. Both are built from the same components, so the sales site can show the app working instead of describing it. Working templates for both are in `app/` and `site/`; this is the spec behind them.

## The app: the desk

### Layout

| Part | Measure | Notes |
|---|---|---|
| Desk | full viewport, `desk` ground | Frame inset `space-3`, one 1px `accent` line, `radius-xl` |
| Layer bar | `size-layerbar` (56px) tall, across the top inside the frame | Logo left; Pace, Minutes, account on the right |
| Stack | `size-stack` (88px) wide, down the left | Product chips grouped foundation → system → human, split by hairlines |
| Window area | the rest | Windows are absolutely placed; nothing scrolls the desk itself |
| Command line | `size-commandline` (48px), bottom | Centred when the area is narrow; bottom right with footer links bottom left from 1100px |

### Window inventory

| Window | Stack chip · label | Layer | Route | Tabs |
|---|---|---|---|---|
| Practice Core | `PC` · Core | Foundation | `/desk/core` | Overview · Usage · Plans |
| Billing | `BL` · Billing | Foundation | `/desk/billing` | Plan & add-ons · Payment method · Invoices |
| Account | `AC` · Account | Foundation | `/desk/account` | People · Details |
| Content Engine | `CE` · Content | System | `/desk/content-engine` | Studio · Usage · Plans · How it works |
| Growth System | `GS` · Growth | System | `/desk/growth-system` | Usage · Plans · How it works |
| Launch | `LN` · Launch | System | `/desk/launch` | Usage · Plans · How it works |
| Paid Ads | `AD` · Ads | System | `/desk/paid-ads` | Usage · Plans · How it works |
| API and MCP | `API` · API & MCP | System | `/desk/api` | Keys · Claude connect · How it works |
| Weekly Call | `WC` · Weekly Call | Human | `/desk/weekly-call` | Next call · Replays |
| Start here | `01` · Start here | Human | `/desk/start` | (none: first run) |
| Resources | from the account menu | Human | `/desk/resources` | (none: a grid) |
| In memory | from Resources | Human | `/desk/in-memory` | (none: a tribute) |

Stack labels are one or two short words; window titles carry the full name.

### Windows: behaviour

- **Open and focus.** A chip opens its window or brings it to the top. The focused window gets `frame-focus`, a full-strength title and the top z-index. Clicking anywhere in a window focuses it.
- **Move.** Drag by the title bar. Positions snap to 8px and stay inside the area, with the title bar always reachable. A focused title bar moves with the arrow keys (8px; Shift for 32px).
- **Resize.** Drag the frame's bottom-right corner (the thicker corner of the inner frame). The minimum size is `size-window-min-w` × `size-window-min-h`.
- **Tuck** (one bar) hides the window but keeps its state: tab, scroll and position. Its chip stays framed. **Close** forgets that state. **Fill** takes the whole area; press it again or drag the window to restore.
- **Deep links.** `/desk/<window>/<tab>` opens that window on that tab. `?open=core,content-engine` opens several. Layout (position, size, tucked) is saved per person and restored on sign-in.
- **One primary button per window.** Secondary actions are `secondary` or `quiet` buttons.
- **Below 768px** there is no free placement. A window opens as a full-height sheet over a `scrim`, the Stack becomes a bottom bar of up to five chips plus "More", and the command line sits above it.

### The repeating product window

Every metered product uses `ProductPanels`, in this order:

1. **Usage.** Three stat tiles (Used this period · Free runs · Minutes left), then the 30-day `UsageChart` with its legend (Charged = finished work, Free = nothing made) and its table view, then the `PlanStrip` with "See plans".
2. **Plans.** A one-line headline with the rate, then the `UnitSlider`. The slider changes volume only, never the rate. Add-ons need a paid plan: the button reads "Choose a plan first" and says why.
3. **How it works.** A one-line headline, a copyable `CodeBox`, three `Steps`, and "Read the docs".

The Content Engine adds one tab in front: **Studio**. Studio is free: paste a link or start from a template, then prompt, organize and preview clips. The only charged action is Render, Export or Download, and that button shows its minute cost. On the free tier, the button shows the cooldown until the next free clip (one per 5-hour window).

### Layer bar

- **Pace** shows the highest percentage across the pace meters: `PACE 18%`. From 80% it turns Peach and stays legible ("near limit"). At 100% it reads `COOLDOWN 1H 12M`. Opening it shows each rolling window as a `Meter` and when it resets.
- **Minutes** shows the balance (`412 MIN`) and turns Peach when it runs low. Opening it splits the balance into "Plan grant" (resets on the billing date) and "Yours to keep" (bought and free, never expire), then "Add minutes".
- **Account** (an initials chip) opens My account, Billing, Resources and Sign out.

### Command line

- One input for both questions and commands. Type `/` anywhere on the desk to focus it.
- Commands: `/usage`, `/minutes`, `/pace`, `/plans`, `/open <window>`, `/help`. Typing `/` lists them; the arrow keys choose, Enter runs, Escape clears.
- Plain questions go to the PracticeOS assistant, which answers in a window, never in a floating chat bubble.
- **Talk to a person** (Peach, human layer) books or opens a support conversation with the team.

### Billing, Account, API and MCP

- Billing reads like a receipt: a plan line, one line per add-on (each with "Add"), taxes and the total. Beside it are "Next payment" and "Payment method".
- Account has one account per domain and many people per account. Each person shows a role, joined date, last active and "Edit name", with filter chips (All, Pending) and "Invite people".
- API keys and Claude connect secrets are shown in full **once**, at creation. After that, only a masked ID (`pos_live_••••••••••3f9a`). "Revoke everything" is a `danger` button that asks to confirm. Never show a full key in docs, screenshots, demos or chat.

### First run: Start here

The first time someone signs in, open **Start here** focused, on top of the desk: a welcome line, one question ("How did you hear about us?", which is also attribution), and "Let's begin". Answering it opens Practice Core and the product the person signed up for.

### Empty, loading and error states

- **Empty desk:** "Nothing open. Pick something from the Stack, or type / below."
- **Loading:** a window keeps its last render at reduced opacity while it refetches. No skeletons, no layout jump.
- **Errors:** `Status` with tone `alert` and a plain sentence that says what to do: "Payment failed. Update your card in Billing."

## The sales site

### Global

- Theme: Ink for every marketing page; Paper for legal pages and docs articles.
- Nav: Logo · Pricing · How it works · Use cases · FAQ · Docs · Log in · **Start free**. Below 860px the links collapse behind a "Menu" button.
- Cookie bar: "Customise", "Reject all" and "Accept all", with reject and accept at equal weight. Nothing non-essential runs before a choice.
- 404: a closed window. `open /the-path` in mono, "No window by that name.", then link chips home.

### Home, in order

1. **Hero** (`SiteHero` + `LiveDesk`): kicker, "Your practice's growth, on one desk.", a one-paragraph lede, "Start free" and "See plans", the mono line "NO CARD · FREE MINUTES NEVER EXPIRE", and the italic aside. On the right, three real windows (one per layer) that visitors can drag.
2. **Proof strip:** mechanics that are true by definition, or numbers that can be shown publicly. Never invented.
3. **Plans:** `PlanFamilies`, one row per product family, then one line with no price: "Need more? Talk to us."
4. **Add-ons:** one line per add-on and a pointer to Pricing.
5. **Pace, in plain words:** two sentences and a link to the FAQ.
6. **Use cases:** numbered stories with filters.
7. **How you use it:** a scripted Claude conversation in a window, using the MCP, with its result.
8. **How it works:** three `Steps`.
9. **Ways to plug in:** the desk, the REST API, Claude through MCP.
10. **FAQ** (`FaqList`): search and topic chips.
11. **Closing band:** "Start on the free plan."
12. **Footer:** product, resources and legal links; Private Practice Collective LLC fine print.

### Other pages

| Page | Contents |
|---|---|
| Pricing | The plans by product family, one "Talk to us" line, add-ons with their unit rate, a pace explainer, and "Start on the free plan" |
| How it works | Three steps, a diagram of where work comes in and goes out, ways to plug in |
| Use cases | Story cards (name, role, one-line outcome, tags), filters by product and workflow, "Share your story" |
| FAQ | Searchable, chips by topic (Minutes, Pace, Plans, Privacy) |
| Docs | One docs site. "API and MCP" is a category inside it, beside Getting started, Billing, Minutes and pace, and Troubleshooting. Same search bar, same category grid. |
| Terms of Service | One page on Paper with sections: License Agreement (EULA), Return and Refund Policy, Fair Use Policy (the legal name for pace), accounts and payment, liability, governing law, termination. Existing routes such as `/return-policy` and `/licensing-agreement` redirect to their section. |
| Privacy Policy | One page on Paper |
| Earn 30% | Affiliate sign-up and terms |

Every legal page goes through attorney review before it is published.

## In memory

The Resources grid ends with one quiet link: **In memory**. It opens a Human-layer window that credits Adam Robinson and the MoltSets pattern this console learned from. It is not a banner and never an interruption. See [tribute-adam-robinson.md](tribute-adam-robinson.md).

## Open decisions

- Pace numbers per plan (short window and weekly cap).
- The order minutes are drawn in (proposed in the metering doc).
- Referral commission length: first payment, 12 months or lifetime.
- Whether the app offers Paper as a user-selectable light mode.

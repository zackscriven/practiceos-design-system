# Metering and pricing

Everything is metered in one unit the customer can see burning, and every window has an easy way to buy more. A free tier brings almost everyone in. Heavy users move up the ladder because of their usage, not because of a sales call. Prices on this page are **proposed, not locked**. Components never hard-code them: live prices come from plan config (`config/plans.example.json`), and design-system assets show `$XX`.

## One unit: minutes

- A minute is one minute of finished work on the account: editing, writing, building, reviewing or managing. Show it as `MIN` in mono, with the number in Nunito (`412` `MIN`).
- Use the same unit in every window. Never show "tokens" or "credits" to a customer.
- **Charge only for finished work.** A run that produces nothing is free, and still appears in the usage chart as Free (`chart-free`), so people can see it.
- Every usage chart carries the line "Charged only for finished work. Free when nothing was made."
- Log every time entry against a case label or client ID. Never a name with clinical detail. No real client information in metering, examples or demo data.

## Free to explore, pay to render

- Prompting, organizing, picking a template and previewing clips are free. Minutes are charged only when a clip is **rendered, exported or downloaded**: the finished work.
- Render, export and download buttons show their minute cost before anyone clicks.
- The free tier gets **one rendered clip per rolling 5-hour window**. Between clips the Pace chip reads `COOLDOWN` with the time left.
- The Content Engine window starts people from **templates** ("I want to clip this"), so they can preview right away.
Open: the minute cost of a render, whether free clips carry a watermark, and preview quality.

## The balance

| Part | Expires | Shown as |
|---|---|---|
| Plan grant | Resets on the billing date | `chart-charged` segment, "Plan grant" |
| Bought minutes | Never | `chart-free` segment, "Yours to keep" |
| Free minutes | Never | `chart-free` segment, "Yours to keep" |

Proposed draw order: the plan grant first (it expires), then bought minutes, then free minutes.

The Minutes chip turns Peach when the balance runs low (the threshold is set in plan config).

## Pace: fair use as a cooldown

- There are two rolling windows: a short one (5 hours) for bursts, and a weekly one (7 days) as the total ceiling.
- Meter whatever is scarce: clips generated, edit minutes, calls to the content engine. Each gets its own `Meter`.
- The chip reads `PACE 18%`. From 80% it turns Peach. At 100% it reads `COOLDOWN 1H 12M` and the work waits. **Waiting is never charged.**
- The legal name, in the Terms of Service only, is the Fair Use Policy.

| Plan | Short window (5 h) | Weekly cap |
|---|---|---|
| Free | 1 rendered clip | TBD |
| Starter | TBD | TBD |
| Pro | TBD | TBD |
| Studio | TBD | TBD |
| Max | TBD | TBD |
| Enterprise | custom | custom |

Set these from real costs before launch.

## The ladder (proposed)

| Plan | Price | Role on the page |
|---|---|---|
| Free | $0 | Entry. A small grant of free minutes that never expires. No card. |
| Starter | $27 / mo | A solo practice on a budget. Gets most people into a paid account. |
| Pro | $97 / mo | **Most chosen**, framed. |
| Studio | $497 / mo | The done-for-you Content Engine, with a monthly session. Makes $97 feel small and $997 feel reasonable. |
| Max | $997 / mo | Studio with more capacity. |
| Enterprise | Contract, no listed price | "Talk to us." Unlimited at a fair pace, daily content, custom setup. |

- Each card shows the one number that changes (minutes a month), a one-line audience, and three points.
- Plans are monthly only. They have no contract and can be cancelled any time from Billing.
- Free and every rung open every window. What changes is the grant and the pace.

## Add-ons

- Sold per minute at a flat rate, only on a paid plan, and billed on the same invoice. The slider sets volume, never the rate.
- Without a paid plan, the add-on button reads "Choose a plan first".
- High-volume custom work goes to a quoted contract outside the plan.

## Studied, not copied

The shape of this model (one visible unit, charge on finished work, a rolling cooldown instead of a hard wall, a free tier that lets people try before they pay, and a free-plus-paid ladder) comes from how Adam Robinson's MoltSets handled usage. The names, wording, unit and pace numbers are ours. Three of the ladder's price points are the same as theirs, on purpose, as a nod. See [tribute-adam-robinson.md](tribute-adam-robinson.md).

## Referral

The referral commission is 30% on paid customers, shown as "Referrals" in the footer and the account menu. Its length (first payment, 12 months or lifetime) is not decided yet.

## Where "buy more" appears

- The Minutes chip in the layer bar ("Add minutes").
- The `PlanStrip` at the bottom of every Usage tab ("See plans").
- The Plans tab of every product window.
- Billing ("Choose plan", "Add").

No window is more than one click from buying more minutes.

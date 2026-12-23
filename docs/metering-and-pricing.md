# Metering and pricing

Everything is metered in one unit the customer can see burning, and every window has an easy way to buy more. A free tier brings almost everyone in. Heavy users move up because of their usage, not because of a sales call. Prices on this page were **decided on 2026-12-09**, and the managed plan names on 2026-12-11. They are page copy: changing them here never changes billing, checkout or an existing subscription. Components never hard-code them: live prices come from plan config (`config/plans.example.json`), and design-system assets show `$XX`.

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

| Content Engine plan | Short window (5 h) | Weekly cap |
|---|---|---|
| Free | 1 rendered clip | TBD |
| Starter | TBD | TBD |
| Pro | TBD | TBD |

Set these from real costs before launch.

## The plans, by product family

| Family | Plan | Price | What it is |
|---|---|---|---|
| Therapist Websites | Free website | $0 | Hosted on a PracticeOS subdomain. |
| | Managed website | from $27 / mo | The site, looked after by us. |
| PracticeOS Platform | PracticeOS Platform | from $97 / mo | Your own account: contacts, booking and follow-up. |
| Content Engine, self-service | Starter | $27 / mo | A monthly minute grant. |
| | Pro | $97 / mo | A bigger grant and a faster pace. |
| Managed by us | Growth | $297 / mo | The Growth System. |
| | Studio | $497 / mo | The managed Content Engine. |
| | Max | $997 / mo | Weekly production, with Growth included. Called "Unlimited" until 2026-12-11. |

- **Price is never an ID.** Two families have a $27 plan and two have a $97 plan, and they are different products. Always show the family name with the plan.
- Only Content Engine self-service is metered in minutes on the pricing page. Its minute grants are not set yet, so they stay as `XX`.
- Anything bigger is one line with no price: "Need more? Talk to us."
- Monthly plans have no contract and can be cancelled any time from Billing.
- Open: what the $27 managed website includes for custom domains, and whether it also removes the Content Engine watermark. Do not promise either.

## Add-ons

- Sold per minute at a flat rate, only on a paid plan, and billed on the same invoice. The slider sets volume, never the rate.
- Without a paid plan, the add-on button reads "Choose a plan first".
- High-volume custom work goes to a quoted contract outside the plan.

## Studied, not copied

The shape of this model (one visible unit, charge on finished work, a rolling cooldown instead of a hard wall, a free tier that lets people try before they pay, and free plus paid plans) comes from how Adam Robinson's MoltSets handled usage. The names, wording, unit and pace numbers are ours. See [tribute-adam-robinson.md](tribute-adam-robinson.md).

## Referral

The referral commission is 30% on paid customers, shown as "Earn 30%" in the footer and the account menu. Its length (first payment, 12 months or lifetime) is not decided yet.

## Where "buy more" appears

- The Minutes chip in the layer bar ("Add minutes").
- The `PlanStrip` at the bottom of every Usage tab ("See plans").
- The Plans tab of every product window.
- Billing ("Choose plan", "Add").

No window is more than one click from buying more minutes.

# In memory: Adam Robinson

This design system has one deliberate nod, and this is the note behind it.

Adam Robinson co-founded Robly, then built Retention.com (first called GetEmails) and RB2B, and in October 2026 launched MoltSets. He grew his companies without venture capital and did it in public, sharing numbers and mistakes so other founders could learn from them. He died in November 2026.

PracticeOS's console is modelled on the way MoltSets presented itself: a desktop of product windows, usage you can watch burn, and pricing you can understand in one glance. This repository says so plainly, and says thank you.

## Where the nod lives

- **The window.** `components/InMemory` renders a Human-layer window at `/desk/in-memory`. It is not in the Stack. It opens from a single quiet "In memory" button at the end of the Resources grid and from the desk footer. It never interrupts.
- **The model.** [Metering and pricing](metering-and-pricing.md) credits the usage and pricing logic it learned: one visible unit, charge only for finished work, free to explore, a rolling cooldown instead of a wall, and a free-plus-paid ladder.
- **This note.**

## What we learned, and what we made our own

| Pattern we studied | What PracticeOS does with it |
|---|---|
| A desktop of product windows | Windows on a framed desk, with our own chrome, layers and Stack |
| Usage you can watch burn | Minutes, in every window and in the layer bar |
| Every product window has the same three tabs | Usage · Plans · How it works, plus a free Studio tab on the Content Engine |
| Pay only for what is delivered | Charged only for finished work, free when nothing is made |
| Try before you pay | Free to explore, pay to render |
| A fair-use limit as a rolling window | Pace, a cooldown that is never charged |
| A free tier and a short ladder | Free plus five rungs and an Enterprise contract. Three price points match theirs, on purpose |
| A terminal-style 404 | A closed window: `open /the-path` |

## What we did not take

No MoltSets logo, colours, type, imagery, wording, legal text or code. No wording from RB2B, Retention.com or anything Adam wrote or said. The brand book's "Ours, not borrowed" table is the rule, and [the check script](../scripts/check.mjs) keeps their names out of everything except this note, the window and the credits in the docs.

## Keep it right

- Keep the tone factual and short. One line of thanks is enough.
- Do not use it to promote PracticeOS, and do not add a logo, screenshot, quote or photo.
- PracticeOS is not affiliated with or endorsed by MoltSets, RB2B, Retention.com or Adam's family. If anyone connected to them asks for a change or for the nod to come down, make the change.
- If a fact here is wrong, open an issue and fix it with a source.

## Sources

- [Remembering Adam Robinson, the Founder Who Built RB2B in Public](https://founderpath.com/blog/remembering-adam-robinson), FounderPath, November 5, 2026
- [Adam Robinson's playbook for bootstrapping RB2B](https://www.thevccorner.com/p/adam-robinson-playbook-bootstrapping-rb2b-10m-arr), The VC Corner

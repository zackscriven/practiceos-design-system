# CommandLine

One input for questions and commands, at the bottom of the desk.

- `commands`: `{ cmd, hint }` (defaults: /usage, /minutes, /pace, /plans, /open, /help). `onRun(text)` receives what was entered.
- Typing `/` lists commands. Arrows choose, Enter runs, Escape clears. The desk focuses it on `/`.
- Pair it with a `human` button, "Talk to a person". Never add a separate floating chat bubble.

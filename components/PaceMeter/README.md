# PaceMeter

Fair use as a cooldown: a chip showing the fullest rolling window, opening to every meter.

- `meters`: `{ label, used, limit, unit? }`, one per scarce thing (clips per 5 hours, edit minutes per 7 days).
- Reads `PACE n%`, turns Peach from 80%, and reads `COOLDOWN` + `cooldown` at 100%.
- `resetsIn`: plain time ("4 h 32 m"). The popover always says waiting is never charged.
- `Meter` is the bar it uses; reuse it anywhere a limit is shown.

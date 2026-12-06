# Stack

The left rail of product chips, ordered foundation → system → human with a hairline between groups.

- `items`: `{ id, label, chip, layer }`. Labels are one or two short words.
- `openIds` frames those chips; `focusedId` marks the current one.
- `onSelect(id)` opens or raises that window.

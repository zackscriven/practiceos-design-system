# PickList

Clip ideas the client chooses from. Each row has a title, a mono meta line, and Make or Drop.

- `items`: `{ id, title, meta?, state? }`. A row with a `state` shows it in place of the buttons.
- `onMake(id)` and `onDrop(id)`. The host owns any confirm step.
- `empty` is the line shown with no items.

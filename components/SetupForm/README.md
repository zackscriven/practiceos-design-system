# SetupForm

The first-run setup: a one-line privacy note, then a card per step with fields and tick boxes, and one Save.

- `steps`: `{ title, done?, fields: { key, label, kind?, placeholder? }[] }`. `kind: 'tick'` makes a tick box.
- The note defaults to "Business details only. Please leave out patient or client information." Keep it near the top.
- `values` and `onChange(key, value)` are controlled by the host.

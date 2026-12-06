# KeyRow

An API key or Claude connect credential, always masked.

- `name`, `lastUsed`, `prefix`, `last4`. It renders `prefix_••••••••••last4` and never more.
- Full keys appear once, at creation, in a separate one-time view.
- "Revoke" is a `danger` button and asks to confirm.

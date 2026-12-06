# SignInPanel

The sign-in window for an invitation-only app: email first, then a 6-digit code.

- `step` is `email` or `code`. The code step shows `email` in the lead and a `Use a different email` button.
- `error` renders in an alert line under the buttons. The panel never says who is on the invitation list.
- `invitationNote` replaces the hint line. `onEmail`, `onCode`, `onBack` do the work.

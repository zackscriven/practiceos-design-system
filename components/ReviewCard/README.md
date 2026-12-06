# ReviewCard

One clip waiting for a decision: title, a mono meta row, the video, then Approve and Request changes. One primary button.

- `state` swaps the buttons for a status box: `sent` (waiting to be recorded), `applied` (recorded, signal border) or `refused` (alert border, nothing changed).
- `media` takes any node, usually a `<video>`. `note` is a quiet line under the card.
- The host owns the confirm step and the change-request text box.

# Window

A product window: the soft square, the title bar, optional tabs and a scrolling body.

- Pass `title`, `layer`, `path` (shown in mono; hidden when narrow) and `tabs`. `children` can be a function of the current tab.
- `focused` draws the peach inner frame (`frame-focus`). There is one focused window at a time.
- Controls: tuck (one bar, hides but keeps state), fill, close. `controls={false}` for showcase windows.
- On a desk, spread `windowProps(w)` from `useWindows` to get dragging, resizing from the frame corner, and keyboard moves.
- Never add traffic-light dots or a dashed focus outline.

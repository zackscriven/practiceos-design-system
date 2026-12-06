# Desk

The whole app shell: the frame, layer bar, Stack, window area and command line, with working windows.

- `windows`: `{ id, title, chip, stackLabel?, layer, path, tabs?, render(tab), x, y, w, h, open?, z? }`.
- `pace`, `minutes`, `account` pass through to the layer bar.
- Drag title bars, resize from the frame corner, tuck, fill and close; `/` focuses the command line; `/open <window>` raises one.
- Give it a container with a height (usually the viewport).

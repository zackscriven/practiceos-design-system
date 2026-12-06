# UsageChart

Minutes per day as stacked columns: charged for finished work, and free when nothing was made.

- `data`: `{ date, charged, free }[]` for 30 days. `sample` adds SAMPLE DATA to the note; `compact` drops the title, tools and note for small windows.
- Built to the dataviz specs: 24px max columns, 4px rounded tops, square baseline, 2px gap between segments, recessive grid, a legend always present, a tooltip per column (value first), arrow-key reading, and a table view.
- `chart-charged` and `chart-free` are validated for colour-blind separation on `well` in each theme. They are dusty by brand design, so the legend and table carry identity too.

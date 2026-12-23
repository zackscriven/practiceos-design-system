# PracticeOS design system

The design system for PracticeOS: tokens, React components, and working templates for the app console and the sales site. It is the only brand system for PracticeOS and stands on its own.

**The idea: a desk inside the frame.** The mark is a soft square with a peach frame and three stacked bars, so the product is a framed desk with windows on it. Every window belongs to one of three layers: Human (Peach), System (Iris) or Foundation (Plum). Everything is metered in one unit, minutes of finished work.

## Look at it

No build needed. Open these files in a browser:

| File | What it is |
|---|---|
| `index.html` | The overview: layers, logo, colour, type, shape, rules and every component. Generated. |
| `app/index.html` | The console: draggable windows, layer bar, Stack, command line, Pace and Minutes. Add `?theme=paper` for light mode, or `?open=core,billing`. |
| `site/index.html` | The sales site home, with the live desk hero. |
| `site/pricing.html` | Pricing, by product family, read from the plan config. |
| `site/terms.html`, `site/privacy.html` | Legal scaffolds on Paper. Not legal advice. |
| `gallery/index.html` | Every component preview, with an Ink and Paper toggle. |

## Use it

```html
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="vendor/react.production.min.js"></script>
<script src="vendor/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
<script>
  const { Desk, demo, consoleWindows } = window.PracticeOS;
  ReactDOM.createRoot(document.getElementById('root')).render(
    React.createElement(Desk, { windows: consoleWindows(), pace: demo.pace, minutes: demo.minutes, account: demo.account })
  );
</script>
```

The components are plain React 18 on `window.PracticeOS`. Types are in `components/index.d.ts`. `PracticeOS.demo` holds sample data for previews and templates; do not ship it.

## What is in here

```
tokens/       tokens.json is the source of truth; tokens.css is generated from it
components/   src/ (React), bundle.css, bundle.js (built), and one folder per component with README and preview
app/          the console template
site/         the sales site and legal templates
config/       plans.example.json, the plans by product family (prices live here, never in components)
fonts/        Nunito (upright and italic) and Spline Sans Mono, variable, OFL
assets/logos/ the mark and two lockups
docs/         brand book, interface spec, metering and pricing, migration note, tribute
gallery/      generated
vendor/       React 18 UMD builds, so everything runs offline
scripts/      tokens, build, overview, check
```

## Build and check

```sh
npm install
npm run build   # tokens.css, components/bundle.js, config/plans.js, gallery/index.html, index.html, vendor/
npm run check   # legacy terms, price placement, plan config, links
```

Generated files are committed so the repository works without a build. Change `tokens/tokens.json` and `components/src/`, then rebuild.

## Read next

- [Brand book](docs/brand-book.md): voice, colour, type, the window system.
- [Interface spec](docs/interface-spec.md): the desk, every window, the sales site.
- [Metering and pricing](docs/metering-and-pricing.md): minutes, pace, the plans.
- [Migrating to PracticeOS](docs/migrating-to-practiceos.md)

## In memory

The console learned its window pattern and its pricing and usage model from Adam Robinson's MoltSets. The look and the words are our own. There is one quiet nod in the app, and a [note](docs/tribute-adam-robinson.md) about it. PracticeOS is not affiliated with or endorsed by MoltSets, RB2B, Retention.com or Adam's family.

## License

Code and documents are MIT, copyright Private Practice Collective LLC (see `LICENSE`). Fonts are under the SIL Open Font License (`fonts/OFL-*.txt`). React is MIT (`vendor/LICENSE-react.txt`). The PracticeOS name and logos are not licensed for use as your own brand.

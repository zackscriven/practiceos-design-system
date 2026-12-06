# Migrating from the Private Practice Collective design system

PracticeOS is a fork that outgrew its parent. The old repository, `zackscriven/PPC-Design-System`, is an archive. Nothing here imports from it or links to it, and it should not be used to build anything new.

## What went away

| Retired | Use instead |
|---|---|
| The framed-P lockup and the Private Practice CRM lockups | `assets/logos/` and the `Logo` component |
| The "Private Practice CRM" name | PracticeOS, one word |
| Playfair Display, including the italic aside | Nunito italic (`aside`) |
| Cream surfaces and the white-dominant marketing rule | Ink by default, Paper for long reading |
| The five content-pillar accent colours | Signal and Accent from the token file |
| The old `PPC` tokens | `tokens/tokens.json`, generated to `tokens/tokens.css` |

## What carried over

Plum, Peach, Mauve and Soft Blush. The peach-framed soft square. Nunito. The voice, and every ban in the brand book.

## What is new

- A standalone token file with two themes, Ink and Paper.
- More than forty React components, bundled to one file, with previews.
- The desk: the app console, with its window system, layer bar, Stack, command line, Pace and Minutes.
- Templates for the console and the sales site (`app/`, `site/`), and the plan ladder as config.

## Moving a project over

1. Replace the old stylesheet with `tokens/tokens.css` and `components/bundle.css`, and set `data-theme` on `<html>`.
2. Swap logos for the files in `assets/logos/`.
3. Replace Playfair Display with Nunito italic, for one line per page at most.
4. Rebuild custom colour with tokens. Do not copy hex values into new code.
5. Run `npm run check` against your own copy of the templates to catch leftovers.

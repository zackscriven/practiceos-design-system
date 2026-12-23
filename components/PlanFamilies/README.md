# PlanFamilies

Plans grouped by product family: a name and one line on the left, its cards on the right. Below 900px the heading sits above the cards.

- `families`: `{ name, lede, plans }`, where `plans` are `PlanCard` props. Build them with `familiesFromConfig(config)`.
- `contact`: one closing line for anything bigger. It never carries a price.
- Two families can both have a "Starter" at the same price. The family name tells them apart, so never show a card without it.
- Prices come from plan config; in system assets use `$XX`.

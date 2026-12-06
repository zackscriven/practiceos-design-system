# ProductPanels

The body of every metered product window: Usage, Plans, How it works.

- `tab` (from the window), `stats`, `usage`, `plan`, `pricing` (`headline`, `sub`, `slider`, `locked`), `how` (`headline`, `code`, `steps`, `docsLabel`).
- Use it with `<Window tabs={PRODUCT_TABS}>{tab => <ProductPanels tab={tab} …/>}</Window>`.
- Keep the order and the tab names. That consistency is the product.

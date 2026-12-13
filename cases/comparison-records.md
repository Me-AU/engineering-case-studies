# Preserving warranty and delivery terms in product comparisons

[All engineering case studies](../README.md)

Two listings with the same product title and price can differ in shipping, condition, or warranty. A comparison that drops those fields can hide the reason the offers differ.

## My contribution

I contributed to Pricegram’s collection work. I reviewed retained electronics exports and storefront scripts to document the fields the data actually preserved.

## Architecture

The retained schema keeps vendor and product context alongside price, currency, delivery, warranty, condition, and specifications. Field availability can vary across source records. The example keeps unknown values explicit.

```mermaid
flowchart LR
    A["Storefront records"]
    B["Extract offer details"]
    C["Normalize comparison fields"]
    D["Keep vendor and source"]
    E["Inspect meaningful differences"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two invented offers list the same laptop at 700 credits. Offer A lists 20 credits shipping and a 12-month warranty. Offer B includes shipping but gives no warranty term. |
| Processing | Preserve each vendor, base price, shipping amount and warranty field. Compute delivered price only where shipping is known. |
| Expected output | Offer A has a delivered price of 720 and a 12-month warranty. Offer B has a delivered price of 700 with warranty unknown. |

## What the design enables

The comparison exposes the trade-off between the delivered cost and documented support terms, while retaining a source record for review.

## Related extraction prototype

A separate browser-rendered extraction experiment explored product details such as stock, warranty, related items and review fields. Inspectable source establishes which fields it attempted to read. The experiment has no verified delivery count and is separate from the retained comparison exports.

## Verification

Inspected the retained export structure and confirmed fields for price, currency, delivery, condition, warranty and specifications. Coverage across all stores, current availability and completeness of optional fields remain unverified.

[Read the public Pricegram project](https://github.com/Me-AU/pricegram) · [See the size-level stock case](size-level-inventory.md)

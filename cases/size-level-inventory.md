# Apparel pricing and stock by size across three stores

<a name="retail-inventory-by-size"></a>

<a name="capturing-size-level-stock-across-storefronts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I collected apparel prices and stock by size across three stores. Shoppers looking for a large jacket can find an item marked available even when only smaller sizes remain.

Seven exports contained **293 entries for 287 distinct product links**. An explicit sold-out label told me a shopper could not buy that size. When a store omitted the size entirely, its availability remained unknown.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## The missing size · illustrative example

Can a shopper buy a large T-17? Both shops display a price of 24 credits and both sell at least one size. Neither observation answers the question.

| Size | Pine | Oak |
|---|---|---|
| S | Sold out | In stock |
| M | In stock | Sold out |
| L | Sold out | Unknown |

Pine disables its large option. Oak never returns a large-size field. A Boolean “available” flag on the item would invite orders that Pine cannot fill. Treating Oak’s missing field as a negative would hide a possible seller.

I keep one observation per storefront, model and size, with the time and source listing. Only an explicit positive qualifies for an in-stock filter.

<a name="my-contribution"></a>

## Collection and storage

I used a worker pool for product pages, with store-specific parsing and retries. The logs included failed database writes. That meant I needed to reconcile the saved rows with the products discovered even when the parser had returned a price and size list.

For a related catalog problem, see how I [distinguished a missing specification from a missing detail page](model-specification-tables.md).

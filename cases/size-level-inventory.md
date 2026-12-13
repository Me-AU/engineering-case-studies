# Capturing size-level stock across storefronts

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I designed the collection workflow around what a shopper could actually order.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Can a shopper buy a large T-17? Both shops display a price of 24 credits and both sell at least one size. Neither observation answers the question.

| Size | Pine | Oak |
|---|---|---|
| S | Sold out | In stock |
| M | In stock | Sold out |
| L | Sold out | Unknown |

Pine disables its large option. Oak never returns a large-size field. A Boolean “available” flag on the item would invite orders that Pine cannot fill. Treating Oak’s missing field as a negative would hide a possible seller.

I keep one observation per storefront, model and size, with the time and source listing. Only an explicit positive qualifies for an in-stock filter.

<a name="verification"></a>

## My contribution

I separated category discovery from product extraction and mapped each storefront’s price and stock information down to the size level. The saved exports preserve those distinctions. The run logs also record failed database writes, so I check storage separately from extraction.

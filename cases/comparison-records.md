# E-commerce price intelligence

<a name="preserving-warranty-and-delivery-terms-in-product-comparisons"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

On [Pricegram’s founding team](https://github.com/Me-AU/pricegram), I designed product comparisons and built the crawlers that collected retailer offers. The price on a listing was only part of what a shopper needed.

Delivery can reverse the ranking. An unlisted warranty needs to stay unknown. In a separate electronics study I checked the exported terms against the original store pages.

**[Compare two offers ↗](https://me-au.github.io/engineering-case-studies/price.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

Two sellers advertise the same laptop for 700 credits. One offer costs 20 more on delivery. It also includes a warranty the other listing never mentions.

| Term | Offer A | Offer B |
|---|---|---|
| Condition | New | Open box |
| Delivery | 20 | Included |
| Total | 720 | 700 |
| Warranty | 12 months | Unknown |

A price sort puts B first. A filter for a documented one-year warranty returns A alone. I would store an explicit “no warranty” as zero months and a missing term as null. The same distinction matters for delivery before summing a total.

[Try a different pair in the Pricegram crawler](https://github.com/Me-AU/pricegram-crawler) · [Compare size-level stock](size-level-inventory.md)

## Related extraction prototype

In a separate browser-based experiment I explored reading stock, warranty, related items and reviews from rendered pages. The scripts show the fields attempted. The comparison above illustrates the output design independently of that prototype.

# E-commerce price intelligence

<a name="preserving-warranty-and-delivery-terms-in-product-comparisons"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Our [Pricegram search example](https://github.com/Me-AU/pricegram) starts with a laptop shopper looking for a Core i5, 16 GB of RAM and a 512 GB SSD. Our team ranked candidates against combinations of those requirements, then checked the individual fields. A missing specification mattered before the shopper ever saw a price.

As the data engineer on the five-person founding team, I helped design the product and built crawlers for five Pakistani retailers. I designed the offer comparison to keep missing delivery fees and warranty terms visible. Pricegram reached the NUST FICS 2023 finals.

**[Compare two offers ↗](https://me-au.github.io/engineering-case-studies/price.html)** · Interactive example with fictional inputs · [Trace an offer from storefront to checkout](https://me-au.github.io/engineering-case-studies/story-pricegram.html)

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

In an independent electronics study, I checked exported shipping and warranty terms against the original store pages.

I also explored reading stock, warranty, related items and reviews from rendered pages in a separate browser prototype. Its scripts show the fields I attempted. The laptop offers above are fictional.

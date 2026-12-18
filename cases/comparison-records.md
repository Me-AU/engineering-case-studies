# E-commerce price intelligence

<a name="preserving-warranty-and-delivery-terms-in-product-comparisons"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A shopper looking for a Core i5 laptop with 16 GB of RAM can overlook an exact match. One store might put the processor in the title and the memory in a specifications table. Searching only the title would miss the offer.

As the data engineer on [Pricegram’s founding team](https://github.com/Me-AU/pricegram), I co-designed the shopping experience and built the crawlers for five Pakistani retailers. Our search engine ranked candidates against combinations of the shopper’s requirements and checked each field. Our five-person team reached the NUST FICS 2023 finals.

Once the configuration matches, buyers still need to compare delivery and warranty terms. I designed this separate example to show when those details change the decision.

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

In an independent electronics study, I checked exported shipping and warranty terms against the original store pages. A saved JSON sample contains 14 laptop records. It shows the fields available for comparison without establishing coverage across stores.

I also explored reading stock, warranty, related items and reviews from rendered pages in a separate browser prototype. Its scripts show the fields I attempted. The laptop offers above are fictional.

# Product catalog engineering

<a name="turning-product-families-into-model-level-specification-tables"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A missing product page and an omitted specification look identical in a spreadsheet. Fixing one requires another retrieval. The other may be the most accurate answer the seller provides.

I built a catalog from listings and detail pages, then grouped the cleaned specifications into CSV files and a workbook. I reconciled listing links with the detail export to separate those gaps.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Two models in one family · illustrative example

A family page promises two products. A single wide row would make it look as if both products carry the same warranty.

| Source path | Model | Range | Warranty |
|---|---|---|---|
| /P7 → /P7/A | A | 0–40 °C | — |
| /P7 → /P7/B | B | — | 2 years |

Each detail page owns its specification cells. The dash means the attribute was absent from that source. Copying A’s operating range to B would create a specification the manufacturer never supplied.

## Check in both directions

Every saved detail should trace back to a listing. The reverse join finds listings still waiting for details. A missing detail record deserves its own exception, separate from a missing attribute on a page we did capture.

[Compare sparse warranty fields](comparison-records.md)

<a name="my-contribution"></a>

I checked the links in both directions. Every saved detail record traced to a listing. Some listings had no matching detail, so I counted them separately from individual missing fields.

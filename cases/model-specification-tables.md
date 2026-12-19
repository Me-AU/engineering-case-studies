# Product catalogs · Matching specifications to individual models

<a name="product-catalog-engineering"></a>

<a name="turning-product-families-into-model-level-specification-tables"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a product catalog from listings and individual model pages, then exported the specifications to CSV and a workbook. I matched each listing to its saved detail record to decide which pages needed another download.

For instance, a missing warranty term could mean the manufacturer left it out. A missing detail record means every specification on that page still needs checking.

| What happened | Next step |
|---|---|
| Page saved, specification absent | Leave the attribute blank. |
| Listing found, detail page missing | Revisit that URL. |

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Two models in one family · illustrative example

A family page promises two products. A single wide row would make it look as if both products carry the same warranty.

| Source path | Model | Range | Warranty |
|---|---|---|---|
| /P7 → /P7/A | A | 0–40 °C | — |
| /P7 → /P7/B | B | — | 2 years |

Each detail page owns its specification cells. The dash means the attribute was absent from that source. Copying A’s operating range to B would create a specification the manufacturer never supplied.

## Check in both directions

I matched the detail export back to the list of discovered links. Every saved detail had a parent listing. Reversing the join exposed listings for which I had no detail record.

[Compare sparse warranty fields](comparison-records.md)

<a name="my-contribution"></a>

I counted those unmatched listings separately so I could identify which downloads to revisit.

The same distinction matters when a retailer [omits one size from an inventory listing](size-level-inventory.md).

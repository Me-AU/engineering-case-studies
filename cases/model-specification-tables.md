# Turning product families into model-level specification tables

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I took the catalog from product discovery through cleanup, grouped CSV files and a workbook.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A family page promises two products. A single wide row would make it look as if both products carry the same warranty.

| Source path | Model | Range | Warranty |
|---|---|---|---|
| /P7 → /P7/A | A | 0–40 °C | — |
| /P7 → /P7/B | B | — | 2 years |

Each detail page owns its specification cells. The dash means the attribute was absent from that source. Copying A’s operating range to B would create a specification the manufacturer never supplied.

## Check in both directions

Every saved detail should trace back to a listing. The reverse join finds listings still waiting for details. A missing detail record deserves its own exception, separate from a missing attribute on a page we did capture.

[Compare sparse warranty fields](comparison-records.md)

<a name="verification"></a>

## My contribution

To check coverage I compared the listing and detail links in both directions. Every saved model traced back to a listing, but some listings lacked a detail record. I kept that gap separate from the missing attributes that varied by product group.

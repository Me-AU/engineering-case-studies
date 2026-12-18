# Regional business listings

<a name="generating-comparable-reports-from-regional-listings"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

To compare asking prices for businesses for sale, researchers needed location and business type alongside the price. I built a collector that organized regional listings into seven-column workbooks so they could compare offers without reopening each page.

Four reports contained **1,234 regional entries**. Counting unique businesses across the country raised a different question. How could I recognize the same business advertised in two regions when the exports lacked a stable listing ID?

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## A listing in two regions · illustrative example

In these invented exports I added a shared listing ID. North contains A, B, C and D. East contains D, E and F. Here are the two entries for D.

```csv
region,id,title,price_label,age_label,path,observed_utc
North,D,Desk,40 credits,Today,/D,08:00
East,D,Desk,40 credits,Today,/D,08:07
```

Keep both D observations for regional reporting. Assuming the ID is stable across regions, **4 + 3 − 1 = 6** distinct listings account for seven rows. A title match alone would be too weak to combine two sellers’ desks.

Before combining records I would also check for [missing or conflicting identifiers](directory-identity.md).

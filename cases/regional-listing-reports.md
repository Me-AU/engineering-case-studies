# Regional business listings

<a name="generating-comparable-reports-from-regional-listings"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

How many listings belong in a national total if the same seller appears in two regional reports? The answer depends on whether the reports describe the same listing.

I built a business listing collector and delivered a seven-column workbook for each location. Researchers could open any regional export and find the same fields in the same order.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## A listing in two regions · illustrative example

North contains A, B, C and D. East contains D, E and F. Here are the two entries for D.

```csv
region,id,title,price_label,age_label,path,observed_utc
North,D,Desk,40 credits,Today,/D,08:00
East,D,Desk,40 credits,Today,/D,08:07
```

Keep both D observations for regional reporting. Assuming the ID is stable across regions, **4 + 3 − 1 = 6** distinct listings account for seven rows. A title match alone would be too weak to combine two sellers’ desks.

Before combining records I would also check for [missing or conflicting identifiers](directory-identity.md).

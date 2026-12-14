# Regional business listings

<a name="generating-comparable-reports-from-regional-listings"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a business listing collector and delivered a seven-column workbook for each location. Researchers could open any regional export and find the same fields in the same order.

A national count needed a different check. One business could appear in two regional reports, so adding up the rows would overstate coverage.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## A listing in two regions · illustrative example

North contains listings A, B, C and D. East contains D, E and F. Each regional workbook is correct, yet adding their row counts overstates the number of listings.

The example uses the same seven fields in both exports.

```csv
region,id,title,price_label,age_label,path,observed_utc
North,D,Desk,40 credits,Today,/D,08:00
East,D,Desk,40 credits,Today,/D,08:07
```

Keep both D observations for regional reporting. Assuming the ID is stable across regions, **4 + 3 − 1 = 6** distinct listings account for seven rows. A title match alone would be too weak to combine two sellers’ desks.

# Regional business listings

<a name="generating-comparable-reports-from-regional-listings"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a collector that turned regional business listings into seven-column workbooks. Researchers could compare asking prices by location and business type without reopening each listing. A business advertised in two regions presented a separate counting problem.

Four reports contained **1,234 regional entries**. The exports lacked a stable listing ID, so a national count of unique businesses would need further matching. The example below shows how a shared identifier would change the calculation.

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

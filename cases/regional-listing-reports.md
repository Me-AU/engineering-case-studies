# Generating comparable reports from regional listings

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a listings collector and turned its output into regional workbooks with a common seven-column layout. The schema made the reports easy to combine. The same listing could still appear in two regions.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

North contains listings A, B, C and D. East contains D, E and F. Each regional workbook is correct, yet adding their row counts overstates the number of listings.

The example uses the same seven fields in both exports.

```csv
region,id,title,price_label,age_label,path,observed_utc
North,D,Desk,40 credits,Today,/D,08:00
East,D,Desk,40 credits,Today,/D,08:07
```

Keep both D observations for regional reporting. Assuming the ID is stable across regions, **4 + 3 − 1 = 6** distinct listings account for seven rows. A title match alone would be too weak to combine two sellers’ desks.

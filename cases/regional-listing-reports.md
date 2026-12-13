# Generating comparable reports from regional listings

[Case library](../README.md)  /  Project note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

North contains listings A, B, C and D. East contains D, E and F. Each regional workbook is correct, yet adding their row counts overstates the number of listings.

The example uses the same seven fields in both exports.

```csv
region,id,title,price_label,age_label,path,observed_utc
North,D,Desk,40 credits,Today,/D,08:00
East,D,Desk,40 credits,Today,/D,08:07
```

Keep both D observations for regional reporting. Assuming the ID is stable across regions, **4 + 3 − 1 = 6** distinct listings account for seven rows. A title match alone would be too weak to combine two sellers’ desks.

<a name="verification"></a>

## My contribution

I worked on the location-based collector and workbook output. I checked the common seven-column structure across saved reports. The field names and records above illustrate the counting rule with invented data.

# Generating comparable reports from regional listings

[All engineering case studies](../README.md)

A researcher may need reports for several regions with the same comparison columns. Adjacent regions can return overlapping results.

## My contribution

I worked on a location-driven listing collector and its workbook output. The archive includes the collector, instructions, and saved reports.

## Architecture

```mermaid
flowchart LR
    A["Choose source-defined location"]
    B["Collect listing records"]
    C["Preserve price and age text"]
    D["Write a workbook per area"]
    E["Compare reported coverage"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two invented regions return four and three observations respectively, with one example listing in both. |
| Processing | Produce one workbook per region with the same seven columns. Preserve the source’s price and age labels as captured. |
| Expected output | Seven regional observations. A count of distinct listings requires a reliable cross-region key. |

## What the design enables

A researcher can compare reported coverage without losing the source area or treating overlapping reports as a count of unique listings.

## Verification

I opened the four saved workbooks as structured data and verified the row counts and matching seven-column shape. The collector and operator guide are also preserved. Current availability, exhaustive coverage and the historical run schedule were outside the check.

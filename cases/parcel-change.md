# Parcel changes and repeatable delivery

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

I designed the workflow for comparing parcel snapshots and delivering changes to a recipient.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Both parcel files have three rows. Comparing just their lengths would miss every change.

[Before](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/before.csv) · [After](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/after.csv) · [Expected CSV](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/expected.csv)

| ID | Before | After |
|---|---|---|
| P-101 | 180,000 · R1 | Same |
| P-102 | 240,000 · R1 | 250,000 · R2 |
| P-103 | 325,000 · C1 | Absent |
| P-104 | Absent | 290,000 · R1 |

[Run the comparison](https://github.com/Me-AU/parcel-snapshot-diff). P-102 produces two field rows, P-103 a removal and P-104 an addition. Comparing the same file to itself leaves only the header.

A missing source is a different problem. [See what to preserve during an outage](recurring-record-exports.md).

<a name="verification"></a>

## My contribution

The difficult decision was when a file could safely replace the previous state. I checked invalid inputs and simulated delivery retries in the original workflow. The standalone comparison here ends with the CSV so you can inspect every change.

# Public parcel monitoring with SQLite · Live-source demo

<a name="property-data-engineering"></a>

<a name="parcel-changes-and-repeatable-delivery"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a public-records demo to test whether running the same collection twice would produce duplicate changes. The first pass over a live county feed returned **75 distinct parcel IDs**. A second pass over the same three pages returned the same IDs and **zero changes**. I simulated the delivery recipient.

I kept the previous SQLite snapshot intact whenever a download was incomplete. Otherwise the report could flag every missing parcel as a removal. I also separated import validation from delivery retries so a retry could reuse an export that had already passed validation.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Comparing two complete snapshots

The public comparison tool uses separate fictional files. Both snapshots contain three rows. Comparing just their lengths would miss every change.

[Before](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/before.csv) · [After](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/after.csv) · [Expected CSV](https://github.com/Me-AU/parcel-snapshot-diff/blob/main/expected.csv)

| ID | Before | After |
|---|---|---|
| P-101 | 180,000 · R1 | Same |
| P-102 | 240,000 · R1 | 250,000 · R2 |
| P-103 | 325,000 · C1 | Absent |
| P-104 | Absent | 290,000 · R1 |

[Run the comparison](https://github.com/Me-AU/parcel-snapshot-diff). P-102 produces two field rows, P-103 a removal and P-104 an addition. Comparing the same file to itself leaves only the header.

A missing source is a different problem. [See what to preserve during an outage](recurring-record-exports.md).

<a name="my-contribution"></a>

## Where the snapshot changes hands

I worked with ZIP and DBF inputs as well as a paginated public data source. In the live-source demo I validated three pages of 25 identifiers each before comparing them with the previous SQLite state. The second pass tested whether identical input left the change file empty. I exercised delivery retries separately with a simulated recipient.

The public tool isolates the comparison so the expected CSV can be checked line by line.

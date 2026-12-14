# Parcel changes and repeatable delivery

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a parcel monitoring workflow that imported successive snapshots, compared them in SQLite and prepared changes for delivery. The key design decision was when to promote a new snapshot. Replacing yesterday’s data too soon could turn a partial download into a list of apparent removals.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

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

<a name="my-contribution"></a>

## Where the snapshot changes hands

I worked with ZIP and DBF inputs and a paginated public data source. One recorded run fetched three pages of 25 parcel identifiers. I checked the input before comparing it with the previous SQLite state, then prepared a change export and exercised delivery retries with a simulated recipient.

A failed delivery and an incomplete download require different responses. For the first, keep the export available for retry. For the second, keep the previous snapshot intact. The public tool isolates the comparison so the expected CSV can be checked line by line.

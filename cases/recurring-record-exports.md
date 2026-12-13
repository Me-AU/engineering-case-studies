# Keeping incremental exports correct during a source outage

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

I built a replay of a daily export to show how I handled missing sources and previously saved records.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

[Download the interactive replay](../demos/recurring-records.html) and open it locally. Select each day and use **Download batch CSV**. The files should contain **3, 2 and 1** change rows, excluding the header.

| Batch | Why the export changes |
|---|---|
| Day 1 | Three new records. Alder and Cedar each own a different PR-1042. |
| Day 2 | Alder’s PR-1042 is withdrawn. Cedar adds PR-1108. The repeat stays out. |
| Day 3 | Alder is unavailable. Cedar’s PR-1108 changes to Released. |

Inspect the saved rows on day 3. Alder’s PR-1042 still says Withdrawn. The collector has no basis for treating silence as a deletion. Using the county together with the ID also keeps Cedar’s PR-1042 independent.

[Compare two complete parcel snapshots](parcel-change.md)

<a name="verification"></a>

## My contribution

I kept the source alongside each record ID and made the saved state visible next to the downloadable CSV. Each replay starts with the same fictional county records.

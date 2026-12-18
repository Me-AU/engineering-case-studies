# Incremental record delivery

<a name="keeping-incremental-exports-correct-during-a-source-outage"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A county feed goes offline on the day another county releases an update. The recipient needs that update, and the collector needs to remember what the unavailable county last reported.

I built a three-day simulation with fictional counties to show how to handle both. The daily CSV contains changes only. The saved state still includes records from the county that missed a day.

**[Replay the exports ↗](https://me-au.github.io/engineering-case-studies/exports.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

[Download the interactive replay](../demos/recurring-records.html) and open it locally. Select each day and use **Download batch CSV**. The files should contain **3, 2 and 1** change rows, excluding the header.

| Batch | Why the export changes |
|---|---|
| Day 1 | Three new records. Alder and Cedar each own a different PR-1042. |
| Day 2 | Alder’s PR-1042 is withdrawn. Cedar adds PR-1108. The repeat stays out. |
| Day 3 | Alder is unavailable. Cedar’s PR-1108 changes to Released. |

Inspect the saved rows on day 3. Alder’s PR-1042 still says Withdrawn. The collector has no basis for treating silence as a deletion. Using the county together with the ID also keeps Cedar’s PR-1042 independent.

[Compare two complete parcel snapshots](parcel-change.md)

# Keeping incremental exports correct during a source outage

[All engineering case studies](../README.md)

A recurring collection can encounter both repeated records and a missing snapshot. Treating a failed fetch as an empty result can erase a source’s last known state.

## My contribution

I built the standalone walkthrough to explain incremental export and source-outage behavior with fabricated county records.

## Architecture

The demo keys records by county and record ID, compares document and status fields, and emits a row only when an item is new or changes. An unavailable source contributes no fresh data. Its saved state stays available during the interruption.

```mermaid
flowchart LR
    A["Scheduled snapshots"]
    B["Key by source and record ID"]
    C["Compare meaningful fields"]
    D["Keep prior state when fetch fails"]
    E["Export only new or changed rows"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Three fabricated batches. Two counties share a record ID. A later batch changes one status, and the final batch has an unavailable county. |
| Processing | Replay each batch with the composite key and preserve saved rows for the unavailable source. |
| Expected output | The three runs emit 3, 2 and 1 rows. County records with the same ID stay separate, and the unavailable county’s last status is preserved. |

## What the design enables

The walkthrough lets a reviewer compare incoming events, stored state and the resulting CSV, including the point where a source cannot be reached.

## Verification

The published demo code was tested for the three export counts, separate source identities, repeatability and retained outage state using its generated fixtures.

Download [the standalone HTML walkthrough](../demos/recurring-records.html) and open it locally. Step through the three batches and use the CSV download to inspect the changes. [Related parcel snapshot case](parcel-change.md)

# Parcel changes and repeatable delivery

[All engineering case studies](../README.md)

A new parcel export needs to tell downstream users which records changed and what a retry should do.

## My contribution

I worked on the pipeline that ingests snapshots, tracks prior state, and prepares changes for export and delivery.

## Architecture

The original workflow reads an extract and compares records with prior SQLite state. It materializes changes for export and separates delivery behind an adapter so retry behavior can be checked independently.

```mermaid
flowchart LR
    A["Incoming extract"]
    B["Read and validate records"]
    C["Compare with SQLite state"]
    D["Materialize changes"]
    E["Delivery adapter"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | The prior snapshot has `P-101` at area `120` and `P-102` at area `80`.|The new snapshot has `P-101` at `125`, leaves `P-102` unchanged, and adds `P-103` at `95`.|Expected export lists `P-101` changed (`120` to `125`) and `P-103` added. Replaying the same snapshot produces no new changes. |
| Processing | Three offline fixture tests exercised repeat/add/change handling, state preservation on empty or invalid input, and simulated delivery retries. The public tool illustrates the comparison with fabricated CSVs. |
| Expected output | Downstream users can inspect the field-level changes. The isolated delivery step makes retries testable without a live destination. |

## What the design enables

undefined

## Verification

[Try Parcel Snapshot Diff](https://github.com/Me-AU/parcel-snapshot-diff)

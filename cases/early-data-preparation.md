# Harmonizing records across historical extracts

[All engineering case studies](../README.md)

Historical source snapshots can describe the same record with different keys, field names, or missing values. An analyst needs a consistent dataset and a traceable cleanup step.

## My contribution

In my first professional role I worked on source-specific collection, parsing, restartable processing, and tabular cleanup for an early research effort.

## Architecture

Collection and parsing map source records into a common structure. Cleanup reconciles duplicate records before creating the analytical extract.

```mermaid
flowchart LR
    A["Historical extracts"]
    B["Parse source records"]
    C["Map common fields"]
    D["Remove duplicate identities"]
    E["Export rows"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | One snapshot uses `profile_id: DEMO-7`. Another uses `record_key: DEMO-7`. |
| Processing | The illustrative mapping produces two rows with the common key `DEMO-7` and equivalent populated fields. |
| Expected output | The export contains one `DEMO-7` row. |

## What the design enables

A consistent, deduplicated table gives downstream research a stable input and keeps the scope of the work clear.

## Verification

A local duplicate-removal check passed on fabricated input. The reviewed artifacts cover collection and preparation. Scoring and deployed services were outside the verification.

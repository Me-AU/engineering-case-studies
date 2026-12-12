# Restartable batch data collection

[All engineering case studies](../README.md)

A long-running collection job can stop with some records already on disk and others still buffered. The restart needs to recognize the difference.

## My contribution

I worked on the collection pipeline and the decisions around partitioning, asynchronous retrieval, and intermediate writes.

## Architecture

Input records are split into independent partitions. Python workers fetch and parse records concurrently, then flush buffered results to partition outputs. On restart, existing records supply the keys for skipping saved work.

```mermaid
flowchart LR
    A["Partitioned input"]
    B["Async fetch and parse"]
    C["Buffered records"]
    D["Persisted partition output"]
    E["Resume from saved keys"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Partition A contains keys `A1`, `A2`, and `A3`. |
| Processing | `A1` and `A2` reach disk. The run stops with `A3` still in memory. |
| Expected output | Resume skips `A1` and `A2`, processes `A3`, and leaves one saved record per key. |

## What the design enables

Durable state makes recovery local to the affected partition. The operator can resume from disk and inspect what was already written.

## Verification

Reviewed source and saved outputs show partitioned runs and persisted records. The standalone demo uses six invented inputs to show interruption, restart, and replay.

[Run Batch Recovery](https://github.com/Me-AU/batch-recovery-demo)

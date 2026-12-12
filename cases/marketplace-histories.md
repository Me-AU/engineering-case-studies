# Cleaning and reconciling transaction histories

[All engineering case studies](../README.md)

Parallel collection improves throughput, but each input still needs an accountable outcome when requests or parsing fail.

## My contribution

I worked on processing dated transactions and tracking the outcomes of parallel jobs and retries.

## Architecture

Workers process each input independently. Parsed transactions become dated rows, and input-level outcomes track completed, failed, and retried work. The final reconciliation compares those outcomes with the retained inputs.

```mermaid
flowchart LR
    A["Input queue"]
    B["Parallel workers"]
    C["Parse dated rows"]
    D["Retry failed records"]
    E["Reconcile input outcomes"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Three fabricated sources `A`, `B`, and `C`. `B` fails on its first attempt. |
| Processing | A retry for `B` succeeds and returns events dated May 3 and May 1. |
| Expected output | The output places `B`’s events in chronological order. The run summary records three completed inputs and one retry. |

## What the design enables

The run summary lets a reviewer distinguish an empty result from work that failed or was never completed.

## Verification

The project dossier reconciles a retained input set. A current end-to-end run against external data was outside the verification.

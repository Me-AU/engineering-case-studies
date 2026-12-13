# Making screenshot batches auditable

[All engineering case studies](../README.md)

A folder of images gives little indication of which URLs were attempted or which items need another run. The capture report is useful alongside the files.

## My contribution

I worked on website capture tooling. The archived work includes an automation notebook and per-run CSV outputs.

## Architecture

```mermaid
flowchart LR
    A["Input URLs"]
    B["Attempt capture"]
    C["Record outcome and timestamp"]
    D["Preserve per-run CSV"]
    E["Review failures and repeats"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | A fabricated capture queue has three URL keys. Two record success and one records a timeout. |
| Processing | Write a dated result for each attempted key. Keep the failed key visible so a reviewer can decide whether to retry it. |
| Expected output | Three attempt rows, with two successful outcomes and one flagged failure. |

## What the design enables

The report makes it possible to compare inputs with recorded outcomes without guessing from the contents of the screenshot folder.

## Verification

I inspected the notebook’s status and timeout handling and checked saved run-table schemas. Some versions record explicit success and occurrence columns. Image quality, service availability and a fresh end-to-end capture run were outside the verification.

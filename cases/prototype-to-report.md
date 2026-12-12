# A research workflow from intake to report

[All engineering case studies](../README.md)

An application around a research workflow needs to show users whether their submission was accepted, where it stands, and how to retrieve the result.

## My contribution

I contributed to the Flutter application, FastAPI backend, and tests in the team project.

## Architecture

The app submits inputs through the API and displays progress. The backend persists workflow state and exposes the resulting report. Status and report retrieval remain separate so the app can show progress before the result exists.

```mermaid
flowchart LR
    A["Flutter intake"]
    B["FastAPI submission"]
    C["Persisted workflow state"]
    D["Processing"]
    E["Report retrieval"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Submit sample request `DEMO-104`.|The app first displays `received`, then `processing`. The illustrative processor returns a stubbed result.|The status page shows `complete`, and the request ID resolves to the sample report. |
| Processing | The reviewed checkout contains my changes in UI, backend, and test paths. Full end-to-end application execution was outside the verification. |
| Expected output | The visible status gives users a way to come back to a submission while processing is underway and retrieve the report once it is ready. |

## What the design enables

undefined

## Verification

undefined

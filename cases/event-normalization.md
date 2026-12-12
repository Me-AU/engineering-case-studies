# Normalizing event listings from multiple sources

[All engineering case studies](../README.md)

Event feeds use different field names and date formats. A shared store needs a consistent record shape while preserving ambiguity for review.

## My contribution

I contributed to the project. The surviving source establishes how fetchers, date normalization, and persistence fit together. Ownership of individual modules was harder to trace.

## Architecture

Source-specific fetchers isolate the input formats. A normalization stage maps common fields and dates. Database helpers persist normalized records for downstream use.

```mermaid
flowchart LR
    A["Source feeds"]
    B["Dispatch to source fetcher"]
    C["Map fields and interpret dates"]
    D["Build common record"]
    E["Persist"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | One feed reports `2025-05-09 18:00` with a UTC offset. Another reports `09/05/25` without a locale. |
| Processing | The first timestamp has a unique interpretation. The second could be May 9 or September 5. |
| Expected output | Illustrative policy stores the first record with its explicit offset and marks the second date for review. |

## What the design enables

A downstream consumer can work with consistent fields and identify dates that require a human decision.

## Verification

The surviving source establishes the dispatch, normalization, and persistence design. The ambiguity policy above illustrates a design choice. Service uptime was outside verification.

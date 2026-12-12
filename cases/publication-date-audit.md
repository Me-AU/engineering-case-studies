# Reconciling dates across two collection passes

[All engineering case studies](../README.md)

A date inventory needs to preserve the difference between a date shown by a search source and a date confirmed by the publisher. It also needs to show which URLs still lack evidence.

## My contribution

I worked on a client audit that paired page titles and URLs with displayed dates and maintained a separate list of unresolved URLs.

## Architecture

The first pass produced dated and unresolved records. A second pass revisited the unresolved set with a broader query. The saved results can be joined back by URL after trimming incidental whitespace.

```mermaid
flowchart LR
    A["Original URL inventory"]
    B["Collect displayed dates"]
    C["Retry unresolved URLs"]
    D["Join by trimmed URL"]
    E["Preserve unresolved list"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Three invented URLs enter the first pass. The first has a displayed date and the other two are unresolved. |
| Processing | The retry returns a displayed date for only the second URL. Match it against the first-pass exception list. |
| Expected output | Two dated records preserve their source type. The third URL stays unresolved. |

## What the design enables

A reviewer can check how each date entered the inventory and see the coverage gained from the second pass without mistaking an unresolved row for a lost record.

## Verification

Reconciled the retained retry and exception files by exact URL after trimming whitespace. Every dated retry matched a previously unresolved URL, and the remaining keys exactly matched the saved final exception list. Publisher-side dates and original site coverage were outside that verification.

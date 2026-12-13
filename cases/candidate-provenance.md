# Keeping candidate provenance through batch verification

[All engineering case studies](../README.md)

A batch enrichment job may return several plausible candidates for one row. A reviewer needs to know where each came from and whether the verification result actually applies to it.

## My contribution

I contributed to enrichment work that separated candidate cleanup, matching and batch verification. The surviving scripts establish the workflow more strongly than authorship of individual modules.

## Architecture

The original work includes normalization, attribution, an asynchronous verification stage and report merging. This public example uses fictional organization records and identifier checks to illustrate the join.

```mermaid
flowchart LR
    A["Input records"]
    B["Normalize candidates"]
    C["Record source evidence"]
    D["Verify a batch"]
    E["Merge results for review"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Fictional organizations return candidate IDs `DEMO-17` and `DEMO-71` for input `ROW-8`. |
| Processing | Keep each candidate’s source next to its key. The mock verifier returns a match for `DEMO-17` and no result for `DEMO-71`. |
| Expected output | One candidate is marked verified by the mock service, the second stays unresolved, and both retain their source labels. |

## What the design enables

Keeping the verification decision attached to a stable key preserves the difference between a plausible match and a checked result during review.

## Related lookup decision

A separate engagement record describes using candidate evidence to decide whether to request a paid lookup. Accuracy, savings and deployment for that work are unverified. The public example focuses on the verified provenance and parsing workstream.

## Verification

Four offline normalization and parsing assertions passed in the reviewed work. External verification, identity match accuracy, and live result quality were outside those checks.

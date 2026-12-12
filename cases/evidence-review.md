# Evidence retrieval and answer review

[All engineering case studies](../README.md)

A question can span several records, and a useful answer needs to show which record supports each claim.

## My contribution

I contributed to the team workflow that scopes the question, plans retrieval, follows structured relationships when they help, and reviews the draft against the returned evidence.

## Architecture

The planner hands off a search scope. The review step can narrow what the draft says when the returned sources support only part of the request. A reviewer can follow a citation back to its underlying excerpt.

```mermaid
flowchart LR
    A["Question"]
    B["Search plan"]
    C["Records and relationships"]
    D["Draft with citations"]
    E["Evidence review"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Which deliveries slipped and why?|Report A records a delayed delivery on Tuesday. Report B mentions maintenance but gives no reason for the delay.|One Tuesday delay is supported by Report A. Cause remains undetermined. |
| Processing | Twelve focused source-budget regression cases passed in the reviewed checkout. These tests covered how the workflow handled the available sources. Answer accuracy on live investigations was outside those checks. |
| Expected output | An answer can remain useful when the evidence is incomplete. In this example it confirms the delay and makes the unresolved cause visible. |

## What the design enables

undefined

## Verification

undefined

## Try the evidence trace

Download [the standalone HTML demo](../demos/evidence-trace.html) and open the saved file in a browser. Select **Missing source** to see the answer retain the inspection time while marking the required signer as unknown. Select the source name to inspect the excerpt. The demo uses invented records and deterministic checks and runs locally.

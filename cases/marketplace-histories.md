# Cleaning and reconciling transaction histories

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I organized the processing of marketplace histories around two timelines.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A worker can finish a retry after the run summary has already counted a failure. I reconcile by **input ID** first, then order each input’s events by event time.

| Input | Attempts in order | Final state |
|---|---|---|
| A | 1 · saved | Complete |
| B | 1 · timeout, 2 · saved | Complete |
| C | 1 · incomplete history | Unresolved |

Three inputs generated four attempts, including one retry. Two histories are usable. C remains in the exception file. Counting failed attempts would incorrectly send B back for more work.

B’s second attempt returned May 3 before May 1. Its history starts on May 1 even though that event arrived last.

<a name="verification"></a>

## My contribution

I kept transaction dates separate from the times collection attempts finished. I tracked parallel jobs and retries, then checked that the saved outcomes reconciled with the inputs. The example ledger uses fictional records and requires no marketplace access.

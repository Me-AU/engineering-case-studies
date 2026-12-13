# Keeping opportunity and company research aligned

[All engineering case studies](../README.md)

Attaching research to the wrong opening can make a plausible-looking dataset unusable. A posting ID or URL is the anchor for the enrichment step.

## My contribution

I worked on consolidating job discoveries and matching them against company research. Related work kept company-level and recruiter-level records in separate exports.

## Architecture

```mermaid
flowchart LR
    A["Posting observations"]
    B["Company-level research"]
    C["Return tentative matches"]
    D["Join by original posting key"]
    E["Review missing or uncertain rows"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Invented postings `JOB‑1` and `JOB‑2` refer to two organizations. A mock research result arrives for `JOB‑2` only. |
| Processing | Join on the posting key and preserve the inbound order. Keep tentative research separate from confirmed ownership. |
| Expected output | `JOB‑1` stays unresolved. `JOB‑2` receives a tentative match linked to its original key. |

## What the design enables

Preserving the posting identity and uncertainty helps a reviewer spot missing research and review a proposed match against the original opening.

## Verification

I compared a retained before-and-after posting pair and verified the same URL sequence after enrichment. Company and recruiter exports show separate output shapes. The check did not establish that a suggested candidate actually owned a vacancy or that the workflow ran on a live schedule.

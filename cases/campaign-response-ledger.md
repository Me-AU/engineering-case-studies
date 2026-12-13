# Separating research, sends and conference replies

[All engineering case studies](../README.md)

Research coverage, campaign delivery and replies are different measures. They can describe different audiences even within one engagement.

## My contribution

I worked on target research, deduplication, enrichment and response tracking for a conference engagement.

## Architecture

```mermaid
flowchart LR
    A["Research shortlist"]
    B["Prepare campaign records"]
    C["Record send events"]
    D["Link replies by campaign"]
    E["Review outcomes"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | An invented shortlist has 12 organizations. Campaign Alpha logs four sends, campaign Beta logs six, and one Beta record receives a reply. |
| Processing | Keep shortlist rows, send events and responses separate. Associate the reply with the send and its campaign. |
| Expected output | Show research coverage separately from sends. Report one reply against Beta’s six recorded sends in this example. |

## What the design enables

A reviewer can see where an outcome was observed and which denominator belongs to it.

## Verification

The archive contains target research, send reports and engagement notes that record response triage. The historical reports do not establish a verified linkage for each campaign. The worked example uses invented records and makes no historical conversion claim.

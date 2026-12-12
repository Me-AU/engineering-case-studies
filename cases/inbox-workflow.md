# Email triage and scheduling

[All engineering case studies](../README.md)

An inbox can contain scheduling requests, messages that need a considered reply, and updates that only need categorizing.

## My contribution

I worked on the workflow for reading messages and attachments, applying labels, preparing drafts, and finding candidate meeting times.

## Architecture

Message parsing and routing feed three outputs: categorization, draft preparation, and calendar options. The scheduling helper can be checked in isolation for working hours, busy intervals, and time boundaries.

```mermaid
flowchart LR
    A["Message and attachments"]
    B["Parse and categorize"]
    C["Choose next action"]
    D["Draft or candidate slots"]
    E["Human review"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | A sender requests a 30-minute call tomorrow. A second sender asks for a decision. A third shares a progress update.|The example calendar has a busy block from 10:00 to 11:00.|The review queue shows candidate slots at 09:30 and 11:30, a reply draft for the decision, and a label for the update. |
| Processing | Two isolated calendar-helper checks passed. A third found that just after a half-hour boundary the helper could propose an elapsed time. Full Gmail and Calendar integration was outside the verification. |
| Expected output | A reviewer can assess both the proposed communication and the available slots before acting. |

## What the design enables

undefined

## Verification

undefined

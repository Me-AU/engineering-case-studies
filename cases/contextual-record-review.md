# Preserving source context for moderation and review

[All engineering case studies](../README.md)

An isolated comment can be hard to interpret once it has been moved into a review spreadsheet. The parent record and collection date preserve useful context.

## My contribution

I worked on a research collection whose review export kept comments alongside the posts and groups they came from. This case focuses on evidence structure and review.

## Architecture

```mermaid
flowchart LR
    A["Source discussion"]
    B["Capture comment observation"]
    C["Attach parent and collection date"]
    D["Keep source provenance"]
    E["Review evidence"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | An invented museum forum has the same comment, “I’m interested,” under a volunteer signup and a book-club announcement. |
| Processing | Store each observation with its own parent record and capture date instead of treating the identical phrase as the same context. |
| Expected output | Two review rows. One refers to volunteering and the other refers to a book club. |

## What the design enables

A reviewer can return to the source context before drawing a conclusion from a short statement.

## Verification

I inspected the retained comment export and verified that it separates comment text, parent-post reference, group reference, and collection date. Contact accuracy, source completeness and outreach outcomes remain unverified.

# Retrieving support documents in a coursework assistant

[All engineering case studies](../README.md)

A support assistant needs a way to select relevant material before it composes a reply. The retrieval step should preserve which document each chunk came from.

## My contribution

In the team coursework project B.A.S.I.C., I contributed preprocessing, vector retrieval, a retrieval-and-generation prototype, and notes for a document upload interface. The repository history ties these pieces to separate changes in the notebook.

## Architecture

The notebook chunks cleaned text, stores document and chunk IDs, and queries a FAISS index. The retrieval function returns both the selected records and distances for the next step. A separate notebook stage experiments with generation from the retrieved context.

```mermaid
flowchart LR
    A["Support documents"]
    B["Sentence chunks"]
    C["Vector lookup"]
    D["Context with source IDs"]
    E["Answer prototype"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two invented help documents describe office hours and where to request a replacement card. |
| Processing | An isolated check supplies fixture vectors and index results so the replacement-card document ranks first. |
| Expected output | The helper returns the replacement-card chunk first and retains each document ID, chunk ID, and distance. |

## What the design enables

The retrieval stage can be checked independently of the answer. An incorrect source selection is visible before any generated text is evaluated.

## Verification

Executed the notebook’s chunking and retrieval helpers using fabricated text and a stub embedding model and index. Both checks passed. The original models, end-to-end generation, answer accuracy and deployment remain unverified.

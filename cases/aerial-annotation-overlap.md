# Planning how to review annotations in overlapping aerial images

[All engineering case studies](../README.md)

An object can be visible in two overlapping image tiles. A reviewer needs a way to consider the pair without treating every nearby annotation as the same object.

## My contribution

During a computer-vision internship, I helped label aerial imagery and documented a proposed way to group detection centers into rows and columns and handle overlaps between neighboring images.

## Architecture

The note identifies the overlap between adjacent views and proposes looking at grouped detection centers. The example below demonstrates the review idea in a shared invented grid.

```mermaid
flowchart LR
    A["Adjacent image tiles"]
    B["Mark visible objects"]
    C["Compare the overlap strip"]
    D["Group likely matches for review"]
    E["Keep disputed pairs visible"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Tile A spans grid positions 0–100 and tile B starts at 80. One marked center in A is at x=90 and a center in B is ten units from B’s left edge. |
| Processing | Express both centers in the shared grid. They coincide at x=90 within the 80–100 overlap. |
| Expected output | The two annotations form one candidate pair for visual review. |

## What the design enables

An explicit overlap region gives reviewers a small set of candidate pairs and a place to record disagreements before any counts are combined.

## Verification

The task records support annotation and design documentation. The example’s coordinates were checked on a fabricated grid. No exact personally owned annotation batch, implemented stitching algorithm, or model quality result was established.

[Related case on reviewing overlapping image regions](image-region-extraction.md)

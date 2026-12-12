# Building and checking pixel-level annotation masks

[All engineering case studies](../README.md)

A useful labeling deliverable has to encode classes exactly while staying aligned with the source image. Designed-for-review overlays and class-index masks serve different readers.

## My contribution

I prepared a manual room-surface annotation sample and checked the exported class and overlay PNGs.

## Architecture

The class mask uses one integer ID per pixel. The visual overlay derives its colors from those IDs. Checking the mask values and dimensions directly helps catch errors that may be hard to see in an overlay.

```mermaid
flowchart LR
    A["Input image"]
    B["Trace visible regions"]
    C["Rasterize class IDs"]
    D["Check alignment and values"]
    E["Export mask and overlay"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | The invented room diagram below has visible wall, floor and ceiling areas, plus a door labeled `other`. |
| Processing | Draw the planes, then reserve the door area for `other`. Derive a soft review overlay from the saved integer mask. |
| Expected output | The diagram, stored class mask and overlay align at 480 × 288 pixels. The mask contains exactly IDs 0, 1, 2 and 3. |

![Invented room diagram, color visualization of the class mask, and the derived review overlay](../assets/room-labels-preview.png)

[Download the exact grayscale class mask](../assets/room-class-ids.png) · [Download the PNG overlay](../assets/room-overlay.png)

## What the design enables

The indexed PNG is usable as a label file, and the overlay lets a reviewer inspect the edges and class decisions at a glance.

## Verification

The original sample records manual tracing and lossless export checks. The public diagram was drawn independently and checked for dimensions, exact IDs and transparent `other` pixels. No segmentation model or accuracy score is claimed.

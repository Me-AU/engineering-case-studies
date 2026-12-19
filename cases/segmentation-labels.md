# Interior segmentation proposal · Pixel masks and review overlays

<a name="interior-segmentation-samples-for-an-annotation-proposal"></a>

<a name="segmentation-data-delivery"></a>

<a name="building-and-checking-pixel-level-annotation-masks"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For an interior segmentation proposal, I hand-labeled two rooms and prepared two versions of each annotation. A reviewer could inspect a transparent overlay on the photograph. A training script could read each pixel’s class from a grayscale mask.

At a doorway, the overlay shows whether the wall label spills across the frame. The corresponding pixel in the mask tells us which class the training code would receive.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![A fictional room, a color key for the label image and a translucent review overlay](../assets/room-labels-preview.png)

*The door stays visible because its class is other. The color view makes the boundary easy to inspect. The saved mask contains integers.*

| Training file · class IDs | Review file · transparent overlay |
|---|---|
| ![Grayscale class IDs](../assets/room-class-ids.png) | ![Color overlay](../assets/room-overlay.png) |

[Download the grayscale mask](../assets/room-class-ids.png) · [Download the transparent overlay](../assets/room-overlay.png)

## Inspect a pixel

Read the mask from the top left using zero-based (x, y) coordinates. Both files are 480 × 288 pixels.

| Point | Surface | ID |
|---|---|---|
| (240, 20) | Ceiling | 3 |
| (180, 150) | Wall | 1 |
| (300, 160) | Door · other | 0 |
| (240, 260) | Floor | 2 |

The door should have zero opacity in the overlay. Reading a display color as a class value would substitute a palette choice for the label.

<a name="my-contribution"></a>

I drew this fictional room separately to demonstrate the checks I used on the proposal samples. The masks illustrate manual annotation. They contain no model predictions.

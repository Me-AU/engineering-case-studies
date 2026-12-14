# Segmentation data delivery

<a name="building-and-checking-pixel-level-annotation-masks"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For a room segmentation dataset, I traced surfaces by hand and delivered both class masks and visual overlays. The model reads numeric IDs. A reviewer sees colors.

I checked the lossless mask against its overlay at individual pixels. That made it possible to verify what a training program would read behind each color.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![A fictional room, a color key for the label image and a translucent review overlay](../assets/room-labels-preview.png)

*The door stays visible because its class is other. The color view makes the boundary easy to inspect. The saved mask contains integers.*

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

The original delivery was a manual annotation job. I drew these public examples separately to show how I checked the mask and the overlay.

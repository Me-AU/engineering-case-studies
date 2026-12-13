# Building and checking pixel-level annotation masks

[Case library](../README.md)  /  Pixel inspection  ·  Fictional example

I traced room surfaces by hand and designed the checks for delivering pixel labels and review overlays.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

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

<a name="verification"></a>

## My contribution

The recipient needed both a machine-readable mask and a way to spot a boundary error by eye. I traced the surfaces manually and checked the lossless class and overlay exports. I drew this illustration independently to demonstrate the annotation checks. No model training was involved.

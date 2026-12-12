# Turning image detections into reviewable regions

[All engineering case studies](../README.md)

When detections crowd together, the region geometry can matter as much as the predicted label. A later reviewer needs to see which windows overlapped and which region was retained.

## My contribution

I contributed to an industrial computer-vision workstream. The audited artifacts include an automated region-segmentation notebook and separate inference exploration.

## Architecture

The segmentation notebook processes predicted regions and handles overlap. The related imaging experiments establish additional exploration. The example below isolates the geometric decision and uses a rule created for this example.

```mermaid
flowchart LR
    A["Input image"]
    B["Detection predictions"]
    C["Candidate regions"]
    D["Overlap review"]
    E["Regions for inspection"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two invented 100 × 100 boxes of the same class. The second shifts right by 20 pixels. |
| Processing | Their intersection covers 8,000 pixels and their union covers 12,000 pixels. The example policy flags a pair if intersection over union exceeds 0.60. |
| Expected output | Overlap is about 0.67. Review the pair and retain the higher-confidence candidate in this example. |

## What the design enables

Making the overlap decision visible helps a reviewer distinguish two distinct objects from duplicate boxes before interpreting the image.

## Verification

The local segmentation notebook contains region prediction and overlap logic. The intersection calculation was checked with fabricated coordinates. Model quality, operating thresholds and deployment were outside the audit.

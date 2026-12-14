# Industrial computer vision

<a name="turning-image-detections-into-reviewable-regions"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In my industrial vision work I ran segmentation and inference experiments and selected regions for inspection. On thermal images, two neighboring pieces of material can produce overlapping detections.

Removing one box might clear a duplicate or hide a region that needs review. I built the example below to show how that decision changes with the overlap threshold.

**[Compare regions ↗](https://me-au.github.io/engineering-case-studies/regions.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Two detections of the same class are shifted by 20 pixels. The decision to keep one depends on how much area they share.

[Download the overlap example](../demos/regions.html) and open the saved file in your browser.

![The solid box A is retained and the dashed box B is suppressed by the example policy.](../assets/regions.png)

Choose **Intersection** and then **Union**. Each box covers 100 × 100 pixels. The common strip is 80 × 100. Subtract that area once from the sum to avoid double-counting it.

**Intersection over union** = 8,000 / 12,000 ≈ 0.67. I chose a cutoff of 0.60 for the illustration so this pair qualifies but a pair sharing only half its combined area would stay separate. Above the cutoff, retain A (0.91) over B (0.76). Two real neighboring objects could still overlap this much.

<a name="my-contribution"></a>

<a name="from-a-frame-to-review"></a>

## From thermal imagery to human review

The workflow starts with an image, collects proposed regions and their scores, then compares overlapping candidates before a person inspects what remains. In a thermal image, two neighboring regions can be meaningful even when the boxes overlap. I would inspect borderline pairs before choosing a threshold for new imagery. The numbers here are illustrative.

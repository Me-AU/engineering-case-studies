# Industrial thermal vision · Preserving neighboring components during segmentation

<a name="thermal-image-segmentation-for-industrial-inspection"></a>

<a name="industrial-computer-vision-for-thermal-inspection"></a>

<a name="industrial-computer-vision"></a>

<a name="turning-image-detections-into-reviewable-regions"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I ran segmentation and inference experiments on industrial thermal images to select regions for inspection. One decision came after detection. Two boxes might identify the same component twice, or they might mark neighboring components.

An overlap filter can hide the second component from an inspector. I traced two candidate regions from a mask through the filter in the example below to show where that happens.

![Illustrative thermal image, segmentation mask and overlapping regions for inspection](../assets/thermal-review.svg)

*The image, mask and boxes are synthetic illustrations. The example below isolates the effect of changing the overlap threshold.*

**[Compare regions ↗](https://me-au.github.io/engineering-case-studies/regions.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## One image, two candidates

In this constructed example, A and B have the same class. Each box covers 100 × 100 pixels. Move B 20 pixels to the right and most of the material inside A will also appear inside B.

[Download the overlap example](../demos/regions.html) and open the saved file in your browser.

![The solid box A is retained and the dashed box B is suppressed by the example policy.](../assets/regions.png)

Choose **Intersection** to see the 80 × 100 strip shared by both boxes. Then select **Union**. Counting that strip once gives 10,000 + 10,000 − 8,000 = 12,000 square pixels.

**Intersection over union** = 8,000 / 12,000 ≈ 0.67. Under the example rule, a ratio above 0.60 triggers suppression. A scores 0.91 and B scores 0.76, so only A reaches the inspector.

<a name="my-contribution"></a>

<a name="from-a-frame-to-review"></a>

## From thermal imagery to human review

I would review the original frame alongside the retained regions. The strip on the right belongs only to B. Whether it contains part of a second object matters more to an inspector than the difference between the two scores.

| Reading of the frame | At a cutoff of 0.60 | At a cutoff of 0.70 |
|---|---|---|
| Two views of one object | One region to inspect | The inspector sees a duplicate. |
| Two neighboring objects | One neighbor drops out. | Both candidates reach review. |

The boxes and scores stay fixed in this comparison. To choose a cutoff for a new set of images, I would inspect borderline pairs with someone who can distinguish neighboring pieces from duplicate detections. The example illustrates that trade-off with invented geometry. It gives no estimate of detector accuracy.

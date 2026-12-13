# Turning image detections into reviewable regions

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

I co-designed an industrial vision workflow that turned model detections into regions a person could inspect.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Two detections of the same class are shifted by 20 pixels. The decision to keep one depends on how much area they share.

[Download the overlap example](../demos/regions.html) and open the saved file in your browser.

![The solid box A is retained and the dashed box B is suppressed by the example policy.](../assets/regions.png)

Choose **Intersection** and then **Union**. Each box covers 100 × 100 pixels. The common strip is 80 × 100. Subtract that area once from the sum to avoid double-counting it.

**Intersection over union** = 8,000 / 12,000 ≈ 0.67. I chose a cutoff of 0.60 for the illustration so this pair qualifies but a pair sharing only half its combined area would stay separate. Above the cutoff, retain A (0.91) over B (0.76). Two real neighboring objects could still overlap this much.

<a name="verification"></a>

## My contribution

I examined overlap decisions in the segmentation notebook and explored inference separately. I chose the boxes, scores and threshold here to illustrate a tradeoff. A rule that catches duplicate boxes can also combine neighboring objects. The example uses fictional inputs and scores.

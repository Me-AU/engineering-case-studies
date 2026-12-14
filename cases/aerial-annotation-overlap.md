# Aerial imagery annotation

<a name="planning-how-to-review-annotations-in-overlapping-aerial-images"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

During a computer vision internship I annotated aerial imagery. Overlapping flight tiles meant the same object could appear twice, with a different position in each image.

I proposed limiting the comparison to the strip shared by the tiles, then asking an annotator to inspect likely duplicates. Here is the coordinate calculation behind that proposal.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Two overlapping tiles · illustrative example

A center ten pixels from the left of tile B looks far from a center at pixel 90 in tile A. Once the two images share a coordinate system, the marks coincide.

```text
global x    0        80 90 100       180
tile A      [---------|-*--]
tile B                [-*-------------]
                      overlap
```

A starts at 0 and B starts at 80. At the same row, A’s local 90 becomes **0 + 90 = 90** and B’s local 10 becomes **80 + 10 = 90**. Both lie in the shared strip from 80 to 100.

I would flag one pair for visual review and keep both source annotations until the object is confirmed. Compare [overlap within a single image](image-region-extraction.md).

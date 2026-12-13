# Planning how to review annotations in overlapping aerial images

[Case library](../README.md)  /  Project note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A center ten pixels from the left of tile B looks far from a center at pixel 90 in tile A. Once the two images share a coordinate system, the marks coincide.

```text
global x    0        80 90 100       180
tile A      [---------|-*--]
tile B                [-*-------------]
                      overlap
```

A starts at 0 and B starts at 80. At the same row, A’s local 90 becomes **0 + 90 = 90** and B’s local 10 becomes **80 + 10 = 90**. Both lie in the shared strip from 80 to 100.

I would flag one pair for visual review and keep both source annotations until the object is confirmed. Compare [overlap within a single image](image-region-extraction.md).

<a name="verification"></a>

## My contribution

During a computer vision internship I labeled aerial images and proposed grouping centers into rows and columns and handling neighboring tiles. This sketch documents the design. It makes no claim of automatic stitching or detection.

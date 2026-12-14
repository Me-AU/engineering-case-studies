# Geometric correspondence

<a name="building-a-reference-mesh-from-aligned-shapes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Two meshes with identical vertex positions gave me a useful test. Swap two corners of a triangle in just one mesh. The distance between every pair of matching vertices is still zero, yet the triangle faces the other way.

For [GeMorph](https://github.com/Me-AU/GeMorph) I built a workflow that selects aligned meshes, averages corresponding vertices and measures distances between shapes.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

First, keep the corner order fixed and move just one vertex between two triangles. At index 1 the inputs are (1, 0, 0) and (1, 0, 2). Their mean is **(1, 0, 1)**.

![Two input triangles and the resulting mean shape](../assets/mesh-reference-mean.png)

## Reproduce the example

Run [the standalone script](../demos/mesh-reference-demo.py) with `python mesh-reference-demo.py` on Python 3.10+. The face remains (0, 1, 2).

Change the second triangle’s face order to (0, 2, 1). The script refuses to average it. Reversing a face can reverse its normal even if the vertex positions are unchanged. This guard still assumes aligned shapes and meaningful correspondence.

[Next step · assigning a material](geometry-surface-preparation.md)

<a name="my-contribution"></a>

My original helper reused the first mesh’s faces even if the second file listed them in a different order. I added the face-order check in the separate public script. Matching face lists alone cannot establish that vertex 17 represents the same anatomical point.

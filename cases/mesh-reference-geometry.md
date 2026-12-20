# Geometric correspondence

<a name="building-a-reference-mesh-from-aligned-shapes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

**Every vertex matches. One triangle faces the wrong way.** Swap two corners of a triangle and its surface normal reverses. A check based on vertex distances alone reports zero error.

I built a reference shape for [GeMorph](https://github.com/Me-AU/GeMorph) by averaging corresponding vertices across aligned meshes. The original helper reused the first mesh’s triangle list, so the output could look consistent even if an input listed its corners in the opposite order. I isolated that failure in a two-mesh example.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

First, keep the corner order fixed and move just one vertex between two triangles. At index 1 the inputs are (1, 0, 0) and (1, 0, 2). Their mean is **(1, 0, 1)**.

![Two input triangles and the resulting mean shape](../assets/mesh-reference-mean.png)

**Why the reference mattered** · In [DNA-to-Face](https://me-au.github.io/engineering-case-studies/story-geomorph.html#starting-face), a group-specific reference could improve the fit when the correct group was known. Using a common reference removed that assumption. Before either comparison, we had to know we were averaging corresponding points.

## Reproduce the example

Run [the standalone script](../demos/mesh-reference-demo.py) with `python mesh-reference-demo.py` on Python 3.10+. The face remains (0, 1, 2).

Change the second triangle’s face order to (0, 2, 1). The script refuses to average it. Reversing a face can reverse its normal even if the vertex positions are unchanged. This guard still assumes aligned shapes and meaningful correspondence.

[Next step · assigning a material](geometry-surface-preparation.md)

<a name="my-contribution"></a>

I added the face-order check in the separate public script. It catches a mismatch in the triangle list. A harder question remains even if every triangle passes. Does vertex 17 refer to the same anatomical point in both shapes? That has to be established before averaging.

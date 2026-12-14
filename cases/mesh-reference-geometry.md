# Geometric correspondence

<a name="building-a-reference-mesh-from-aligned-shapes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For [GeMorph](https://github.com/Me-AU/GeMorph) I built a workflow that selects aligned meshes, averages corresponding vertices and measures distances between shapes.

The arithmetic depends on a strong assumption. Vertex 17 has to represent the same point on both surfaces. The public check catches a related problem when two files list their faces in different orders.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Only one vertex changes between two triangles. At index 1 the inputs are (1, 0, 0) and (1, 0, 2). Their mean is **(1, 0, 1)**.

![Two input triangles and the resulting mean shape](../assets/mesh-reference-mean.png)

## Reproduce the example

Run [the standalone script](../demos/mesh-reference-demo.py) with `python mesh-reference-demo.py` on Python 3.10+. The face remains (0, 1, 2).

Change the second triangle’s face order to (0, 2, 1). The script refuses to average it. Reversing a face can reverse its normal even if the vertex positions are unchanged. This guard still assumes aligned shapes and meaningful correspondence.

[Next step · assigning a material](geometry-surface-preparation.md)

<a name="my-contribution"></a>

I built an experiment that averaged corresponding vertices and measured distances between shapes. The original helper reused the first mesh’s faces even when the second mesh ordered them differently. In this standalone script I added a check that rejects that mismatch.

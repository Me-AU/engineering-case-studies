# 3D appearance and texture mapping

<a name="preparing-surface-regions-and-uv-materials-for-a-3d-mesh"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

When a patch of color shifts on a reconstructed face, changing the shape model may leave the problem untouched. A renderer can put the wrong color on a perfectly stationary point.

For [GeMorph](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md#trait-and-pigmentation-research), I built two ways to color a surface. One assigns colors directly to indexed regions. The other uses Blender’s UV coordinates to sample an image. Keeping the vertices fixed let me isolate the effect of texture placement.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![Invented UV square with two sample points and the two-color material](../assets/uv-material-example.png)

A point at **u = 0.25** lands in the teal half of the texture. Move horizontally to **u = 0.75** at the same height and the sample becomes rust. Both triangles stay in place.

## From a vertex to a material

The two triangles form a square. Give their corners UV coordinates between zero and one, then assign the same textured material to both faces. For this illustration teal occupies `u < 0.5`. Rust includes the boundary. At exactly 0.5 this hard rule returns rust. Filtering in an actual renderer can blend the colors.

[How I built a reference shape](mesh-reference-geometry.md)

<a name="my-contribution"></a>

I drew this square and checked the sampling rule using synthetic colors. This checks texture placement alone. It tells us nothing about the accuracy of a pigmentation prediction.

Compare the two texture samples with the [displacement map](mesh-diagnostics.md). Here the positions stay fixed and the color changes. In the reconstruction check the color encodes how far each point moved.

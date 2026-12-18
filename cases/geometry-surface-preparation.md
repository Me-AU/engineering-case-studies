# 3D appearance and texture mapping

<a name="preparing-surface-regions-and-uv-materials-for-a-3d-mesh"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A patch of color shifts on a reconstructed face. Before changing the 3D model, I wanted to isolate two possible causes. Had the surface moved, or had the renderer sampled the wrong part of the texture?

In [GeMorph](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md#trait-and-pigmentation-research), I built two ways to assign color. I could color a region directly by vertex index or use Blender’s UV coordinates to select part of an image. Holding the shape fixed let me isolate the effect of texture placement.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![Invented UV square with two sample points and the two-color material](../assets/uv-material-example.png)

A point at **u = 0.25** lands in the teal half of the texture. Move horizontally to **u = 0.75** at the same height and the sample becomes rust. Both triangles stay in place.

## From a vertex to a material

The two triangles form a square. Give their corners UV coordinates between zero and one, then assign the same textured material to both faces. For this illustration teal occupies `u < 0.5`. Rust includes the boundary. At exactly 0.5 this hard rule returns rust. Filtering in an actual renderer can blend the colors.

[How I built a reference shape](mesh-reference-geometry.md)

<a name="my-contribution"></a>

I drew this square and checked the sampling rule using synthetic colors. This checks texture placement alone. It tells us nothing about the accuracy of a pigmentation prediction.

Compare the two texture samples with the [displacement map](mesh-diagnostics.md). Here the positions stay fixed and the color changes. In the reconstruction check the color encodes how far each point moved.

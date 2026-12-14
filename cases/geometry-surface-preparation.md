# 3D appearance and texture mapping

<a name="preparing-surface-regions-and-uv-materials-for-a-3d-mesh"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I developed two ways to apply appearance to a GeMorph mesh. One assigned colors to indexed regions. The other used Blender and UV coordinates to map materials onto the surface.

Holding the vertices fixed let me inspect the texture independently. If a color landed in the wrong place, I could trace the mapping without changing the shape.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![Invented UV square with two sample points and the two-color material](../assets/uv-material-example.png)

A point at **u = 0.25** lands in the teal half of the texture. Move horizontally to **u = 0.75** at the same height and the sample becomes rust. Both triangles stay in place.

## From a vertex to a material

The two triangles form a square. Give their corners UV coordinates between zero and one, then assign the same textured material to both faces. For this illustration teal occupies `u < 0.5`. Rust includes the boundary. At exactly 0.5 this hard rule returns rust. Filtering in an actual renderer can blend the colors.

[How I built a reference shape](mesh-reference-geometry.md)

<a name="my-contribution"></a>

I drew this square and checked its two sample points separately from the original research assets.

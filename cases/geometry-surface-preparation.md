# Preparing surface regions and UV materials for a 3D mesh

[Case library](../README.md)  /  Illustrated method  ·  Fictional example

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

![Invented UV square with two sample points and the two-color material](../assets/uv-material-example.png)

A point at **u = 0.25** lands in the teal half of the texture. Move horizontally to **u = 0.75** at the same height and the sample becomes rust. Both triangles stay in place.

## From a vertex to a material

The two triangles form a square. Give their corners UV coordinates between zero and one, then assign the same textured material to both faces. For this illustration teal occupies `u < 0.5`. Rust includes the boundary. At exactly 0.5 this hard rule returns rust. Filtering in an actual renderer can blend the colors.

[How I built a reference shape](mesh-reference-geometry.md)

<a name="verification"></a>

## My contribution

I wrote two preprocessing tools for a team geometry project. The first colored indexed mesh regions. The second configured a material on a UV-mapped mesh in Blender. I checked the two samples on an independent diagram. It contains no original mesh or texture.

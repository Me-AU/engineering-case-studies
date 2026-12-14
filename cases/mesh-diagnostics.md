# 3D reconstruction error analysis

<a name="locating-errors-in-a-mesh-fit"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A single average can make a poor local fit look acceptable. For our GeMorph research I wanted to know which part of a reconstructed surface needed attention.

I worked on experiment design, reference geometry and evaluation. I measured displacement at corresponding vertices and mapped those distances back onto the mesh.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![A bright local peak on the displacement map beside the reference and fitted surfaces](https://raw.githubusercontent.com/Me-AU/mesh-fit-diagnostics/main/assets/mesh-fit-preview.png)

**Peak 0.22, mean 0.013.** The bright patch shows where the fit moved. Across 1,089 synthetic vertices most points barely moved, so the average gives little warning of the peak.

## Check the arithmetic on nine vertices

[Run the CLI](https://github.com/Me-AU/mesh-fit-diagnostics#run-it) and open the CSV. Vertex 5 moved 0.20 units and vertex 6 moved 0.10. The other seven stayed fixed. Dividing 0.30 by nine gives a mean near 0.0333.

Now try the [reversed face](https://github.com/Me-AU/mesh-fit-diagnostics/blob/main/samples/reversed-face.obj). The coordinates are identical, yet the tool rejects the changed face order before reporting a misleading zero.

<a name="my-contribution"></a>

I built this separate OBJ tool with known offsets and a reversed face so the expected result is easy to verify. Measurements assume aligned surfaces and corresponding vertices.

# 3D reconstruction error analysis

<a name="locating-errors-in-a-mesh-fit"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In GeMorph I wanted to see exactly where a reconstructed facial surface diverged from its reference. A single average gave me no way to locate the worst fit.

I co-designed the experiments, prepared reference geometry and measured displacement between corresponding vertices. Mapping those distances back onto the surface made it possible to inspect a local error alongside the average.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![A bright local peak on the displacement map beside the reference and fitted surfaces](https://raw.githubusercontent.com/Me-AU/mesh-fit-diagnostics/main/assets/mesh-fit-preview.png)

**Peak 0.22, mean 0.013.** I deliberately introduced a bump in this synthetic surface. Most of the 1,089 vertices barely moved. The bright patch shows where the change occurred. These values describe the injected error.

In a [separate reconstruction experiment](https://github.com/Me-AU/mesh-fit-diagnostics/tree/main/experiment), I compared a fitted model with a baseline on held-out synthetic surfaces. Neither exercise measures genomic prediction.

<details>
<summary>Inspect the smaller example and the face-order check</summary>

## Check the arithmetic on nine vertices

[Run the CLI](https://github.com/Me-AU/mesh-fit-diagnostics#run-it) and open the CSV. Vertex 5 moved 0.20 units and vertex 6 moved 0.10. The other seven stayed fixed. Dividing 0.30 by nine gives a mean near 0.0333.

Now try the [reversed face](https://github.com/Me-AU/mesh-fit-diagnostics/blob/main/samples/reversed-face.obj). The coordinates are identical, yet the tool rejects the changed face order before reporting a misleading zero.

</details>

<a name="my-contribution"></a>

I built this separate OBJ tool with known offsets and a reversed face so the expected result is easy to verify. Measurements assume aligned surfaces and corresponding vertices.

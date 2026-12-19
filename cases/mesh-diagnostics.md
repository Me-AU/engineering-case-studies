# Mapping local errors in 3D facial reconstruction

<a name="3d-reconstruction-error-analysis"></a>

<a name="locating-errors-in-a-mesh-fit"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For our [GeMorph research](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md), I co-designed experiments and prepared the reference geometry. To see where a reconstruction lost facial detail, I measured the distance between each pair of corresponding vertices and mapped those errors onto the 3D surface.

The error map reveals local changes that barely affect the average. This particular test gives the model the original mesh as input. Predicting facial shape from genomic data requires a separate evaluation.

**[Adjust the mesh ↗](https://me-au.github.io/engineering-case-studies/geometry.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![A bright local peak on the displacement map beside the reference and fitted surfaces](https://raw.githubusercontent.com/Me-AU/mesh-fit-diagnostics/main/assets/mesh-fit-preview.png)

**Peak 0.22, mean 0.013.** I deliberately introduced a bump in this synthetic surface. Most of the 1,089 vertices barely moved. The bright patch shows where the change occurred. These values describe the injected error.

The same question matters when choosing a model. In a [separate compression test](https://github.com/Me-AU/mesh-fit-diagnostics#a-reconstruction-experiment), increasing the number of principal components from six to ten lowered mean error on all 32 altered synthetic surfaces. The worst error **grew on 17 of them**. Neither exercise measures how well genomic information predicts appearance.

<details>
<summary>Inspect the smaller example and the face-order check</summary>

## Check the arithmetic on nine vertices

[Run the CLI](https://github.com/Me-AU/mesh-fit-diagnostics#run-it) and open the CSV. Vertex 5 moved 0.20 units and vertex 6 moved 0.10. The other seven stayed fixed. Dividing 0.30 by nine gives a mean near 0.0333.

Now try the [reversed face](https://github.com/Me-AU/mesh-fit-diagnostics/blob/main/samples/reversed-face.obj). The coordinates are identical, yet the tool rejects the changed face order before reporting a misleading zero.

</details>

<a name="my-contribution"></a>

I built this separate OBJ tool with known offsets and a reversed face so the expected result is easy to verify. Measurements assume aligned surfaces and corresponding vertices.

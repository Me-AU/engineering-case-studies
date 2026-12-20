# 3D reconstruction error analysis

<a name="locating-errors-in-a-mesh-fit"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A low average reconstruction error can hide the loss of a distinctive facial feature. In our [GeMorph research](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md), I needed a way to locate the areas that warranted a closer look.

My teammates and I developed the prototype and evaluated its reconstructions. I co-designed the experiments and prepared the reference geometry. I measured distances between corresponding vertices and mapped those distances back onto the surface. That let me inspect the shape a model could reconstruct when it already had the mesh as input. Predicting a shape from genomic data requires a separate evaluation.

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

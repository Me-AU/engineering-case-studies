# Locating errors in a mesh fit

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

![A bright local peak on the displacement map beside the reference and fitted surfaces](https://raw.githubusercontent.com/Me-AU/mesh-fit-diagnostics/main/assets/mesh-fit-preview.png)

**Peak 0.22, mean 0.013.** The bright patch shows where the fit moved. Across 1,089 synthetic vertices most points barely moved, so the average gives little warning of the peak.

## Check the arithmetic on nine vertices

[Run the CLI](https://github.com/Me-AU/mesh-fit-diagnostics#run-it) and open the CSV. Vertex 5 moved 0.20 units and vertex 6 moved 0.10. The other seven stayed fixed. Dividing 0.30 by nine gives a mean near 0.0333.

Now try the [reversed face](https://github.com/Me-AU/mesh-fit-diagnostics/blob/main/samples/reversed-face.obj). The coordinates are identical, yet the tool rejects the changed face order before reporting a misleading zero.

<a name="verification"></a>

## My contribution

I worked on comparing geometry in GeMorph and built the independent OBJ diagnostic. The checks cover controlled offsets and topology mismatch. They assume corresponding vertices on already aligned surfaces.

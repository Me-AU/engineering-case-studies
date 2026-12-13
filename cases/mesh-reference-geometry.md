# Building a reference mesh from aligned shapes

[All engineering case studies](../README.md)

A reference shape can summarize a group of aligned meshes, but averaging only makes sense when the vertex positions correspond and the meshes share a topology. I worked on this geometry step for the GeMorph team research prototype.

## My contribution

I added the reference-generation experiment, including scripts that averaged corresponding vertices and measured the distance between meshes. The public demonstration isolates the geometry calculation and replaces the original inputs with two invented triangles.

## Architecture

```mermaid
flowchart LR
    A["Aligned sample meshes"] --> B["Check vertex count and ordered faces"]
    B --> C["Average corresponding coordinates"]
    C --> D["Reuse the common topology"]
    D --> E["Inspect the reference geometry"]
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two triangles have the same ordered faces. The second vertex is at z=0 in the first triangle and z=2 in the second. |
| Processing | Average the coordinates at each matching vertex index. |
| Expected output | The second vertex lands at z=1. The other two vertices and the triangle connectivity stay the same. |

![Independently drawn triangles showing a flat input, a raised input and their mean reference geometry](../assets/mesh-reference-mean.png)

## Verification

The original geometry helpers passed a synthetic vertex-mean and distance check. The archived averaging helper reused the first mesh’s faces when the second input had different face ordering. The independent demo rejects that mismatch, rejects unequal vertex counts, and verifies the two-input average. Topology agreement is necessary for the demo, and alignment and correspondence are still assumed.

## Reproduce the example

Download [the standalone Python script](../demos/mesh-reference-demo.py) and run `python mesh-reference-demo.py` with Python 3.10 or later. It prints the exact vertices and face indices for the invented reference mesh. [Related surface-preparation case](geometry-surface-preparation.md) · [Public GeMorph research overview](https://github.com/Me-AU/GeMorph)

# Locating errors in a mesh fit

[All engineering case studies](../README.md)

A single error statistic can hide a concentrated geometric defect. Per-vertex distances make it possible to inspect where the fit differs.

## My contribution

I participated in the original geometry work and published a standalone diagnostic using corresponding OBJ vertices and fabricated meshes.

## Architecture

The diagnostic checks the inputs, compares paired vertices in their shared coordinate units, and summarizes the distribution alongside a spatial error view. The vertex pairing is an input assumption.

```mermaid
flowchart LR
    A["Reference and fitted meshes"]
    B["Validate vertex pairing"]
    C["Compute per-vertex distances"]
    D["Summarize error"]
    E["Locate local deviations"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Nine corresponding vertices. The fitted mesh displaces vertices 5 and 6 by 0.20 and 0.10 coordinate units.|The paired distances contain seven zeros and the two known offsets.|Maximum distance is 0.20 and RMSE is about 0.0745. The detailed output isolates the two affected vertices. |
| Processing | Ten synthetic assertions passed across the reviewed original metric variants. The independent public tool also passed four tests. These checks establish behavior on controlled inputs. |
| Expected output | A researcher can inspect whether an aggregate error comes from a broad shift or a small region before interpreting the fit. |

## What the design enables

undefined

## Verification

[Run Mesh Fit Diagnostics](https://github.com/Me-AU/mesh-fit-diagnostics)

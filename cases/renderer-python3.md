# Porting a face-reconstruction renderer to Python 3

[All engineering case studies](../README.md)

Microsoft’s [Deep3DFaceReconstruction](https://github.com/microsoft/Deep3DFaceReconstruction) uses a TensorFlow mesh renderer. I worked on preparing a local checkout for Python 3 and updating the renderer dependency. This case follows one change I could verify independently of the full model.

## My contribution

The public fork’s [attributable commit](https://github.com/Me-AU/Deep3DFaceReconstruction/commit/9d2df721f0e9b5803b40846e939f72c5a86a6605) changes a setup link. My local compatibility commit records renderer integration changes. Two files match files in the renderer dependency. The rasterizer wrapper changes the batch loop from Python 2’s iteration name to Python 3’s built-in. The nested dependency history separately records build configuration and binary changes. Renderer and reconstruction model credit belong to the [renderer project](https://github.com/google/tf_mesh_renderer) and [Microsoft’s research project](https://github.com/microsoft/Deep3DFaceReconstruction).

## Architecture

```mermaid
flowchart LR
    A["Reconstructed mesh batch"] --> B["Python rasterizer wrapper"]
    B --> C["Per-item loop checked in isolation"]
    C --> D["TensorFlow native rasterizer"]
    D --> E["Rendered outputs"]
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | A synthetic batch shape with three mesh slots. |
| Processing | Execute the loop header extracted from each revision under Python 3 and record the visited indices. |
| Expected output | The old header raises a name error. The revised header visits indices 0, 1 and 2 in order. An empty batch visits no indices. |

## Verification

The extracted loop passed for batch sizes 0, 1 and 3. The test covers batch iteration. The TensorFlow native library, end-to-end inference and reconstruction quality remain unverified.

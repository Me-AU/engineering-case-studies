# 3D rendering compatibility

<a name="porting-a-face-reconstruction-renderer-to-python-3"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A legacy renderer stopped before processing its first mesh under Python 3.

While adapting a face reconstruction project I traced the error to its batch loop and isolated the change so I could check it without loading the native rendering library.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

A small Python 2 compatibility problem stopped a batch loop before it could visit the first mesh. Under Python 3 the extracted header raised `NameError` on `xrange`. Changing the loop to `for i in range(batch_size):` gives a narrow, testable result.

| Batch size | Visited indices |
|---|---|
| 0 | none |
| 1 | 0 |
| 3 | 0, 1, 2 |

The empty case matters. Looking up mesh zero before entering the loop would fail even though there is no work to do.

I checked iteration in isolation. The native TensorFlow library, reconstruction inference and output quality remain untested.

<a name="my-contribution"></a>

My [public fork change](https://github.com/Me-AU/Deep3DFaceReconstruction/commit/9d2df721f0e9b5803b40846e939f72c5a86a6605) corrected the clone link. The loop change remains local. [Google’s mesh renderer project](https://github.com/google/tf_mesh_renderer) supplied the renderer, and [Microsoft’s research team](https://github.com/microsoft/Deep3DFaceReconstruction) developed the reconstruction model.

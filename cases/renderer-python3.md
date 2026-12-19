# 3D rendering compatibility

<a name="porting-a-face-reconstruction-renderer-to-python-3"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

While porting a legacy 3D face renderer to Python 3, I hit a failure before the first mesh appeared. I wanted the smallest test that could tell me whether the native renderer had even been called.

I extracted the loop that passes a batch of meshes to the renderer. A one-item batch failed before visiting index 0, so I could reproduce the problem without the native library or a reconstruction model.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Under Python 3 the extracted loop raised `NameError` on `xrange`. Changing the loop to `for i in range(batch_size):` gives a narrow, testable result.

| Batch size | Visited indices |
|---|---|
| 0 | none |
| 1 | 0 |
| 3 | 0, 1, 2 |

The empty case matters. Looking up mesh zero before entering the loop would fail even though there is no work to do.

I checked iteration in isolation. The native TensorFlow library, reconstruction inference and output quality remain untested.

<a name="my-contribution"></a>

My [public fork change](https://github.com/Me-AU/Deep3DFaceReconstruction/commit/9d2df721f0e9b5803b40846e939f72c5a86a6605) corrected the clone link. The loop change remains local. [Google’s mesh renderer project](https://github.com/google/tf_mesh_renderer) supplied the renderer, and [Microsoft’s research team](https://github.com/microsoft/Deep3DFaceReconstruction) developed the reconstruction model.

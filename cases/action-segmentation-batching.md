# Training a video action segmenter on clips of unequal length

<a name="temporal-action-segmentation"></a>

<a name="testing-the-action-segmentation-batch-boundary"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For the VisionRD hackathon, I co-designed our team’s temporal action segmentation workflow and wrote the notebook and training loop. We wanted the model to assign an action to every frame, even when clips in the same batch had different lengths.

Shorter clips need padding. If a padded position gets a valid action label, the model trains on a frame that never existed. The synthetic batch below shows the problem where clip B ends one frame before clip A.

<a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

![Clip A has three labeled frames. Clip B ends after two and has one padded position.](../assets/action-segmentation-batch.png)

| Clip B | First frame | Second frame | Padding |
|---|---:|---:|---:|
| Target | 0 | 1 | −100 |
| Mask for each class | 1 | 1 | 0 |

There are five labeled frames in this six-position batch. Clip B’s last target is **−100**, which the loss ignores. Treating it as zero would teach the model an extra example of class 0.

- Features have shape `(2, 2048, 3)`. Each clip gets three time positions.
- Targets have shape `(2, 3)`. Without warping, B has `[0, 1, -100]`.
- The mask has shape `(2, 2, 3)`. Each class in B uses `[1, 1, 0]`.

[Run the CPU check](https://github.com/Me-AU/VRD-AI-Hackathon24#reproduce-the-boundary-check). A deliberately short label sequence exposes a size error before training. With matching labels, a separate single-epoch notebook run produced finite loss and changed weights. Both use synthetic features.

<a name="my-contribution"></a>

I used [the notebook and training loop](https://github.com/Me-AU/VRD-AI-Hackathon24/blob/main/dataloader/test.ipynb) to put [the team’s loader](https://github.com/Me-AU/VRD-AI-Hackathon24/blob/main/dataloader/action_dataloader.py) through that path. I also prepared setup guidance and scaffolding for a separate team fork. These checks establish batch behavior and a training step. Accuracy on real videos remains unmeasured.

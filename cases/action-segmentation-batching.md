# Testing the action-segmentation batch boundary

[All engineering case studies](../README.md)

Framewise action segmentation pairs each feature timestep with a label. Two clips of different lengths can share a batch if padding is represented consistently in the inputs, targets and valid-frame mask.

## My contribution

I added setup notes and a scaffold to a private collaborative fork. In the related public VisionRD hackathon project, I added the [test notebook and training-loop prototype](https://github.com/Me-AU/VRD-AI-Hackathon24/commit/88a77f56739620126702271581703231bf4b83bb). It exercises the [team’s loader](https://github.com/Me-AU/VRD-AI-Hackathon24/blob/88a77f56739620126702271581703231bf4b83bb/dataloader/action_dataloader.py) and feeds batches into a small temporal convolution example.

## Architecture

```mermaid
flowchart LR
    A["Frame features and labels"] --> B["Team batch loader"]
    B --> C["Padded features, targets and mask"]
    C --> D["Notebook temporal convolution"]
    D --> E["Loss that ignores padded labels"]
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Clip A has three labeled frames and clip B has two. Each frame supplies a vector of 2,048 fabricated feature values. |
| Processing | Build one batch with a time dimension of three and ignore padded target ID −100 when computing training loss. |
| Expected output | Feature tensor shape (2, 2048, 3). Clip B targets are [0, 1, −100], with valid-frame mask [1, 1, 0] for each class. |

![Action timeline with three labeled frames in clip A and one ignored position at the end of clip B](../assets/action-segmentation-batch.png)

## Verification

The public notebook cells ran on CPU with generated features and labels, using one epoch and the non-warping loader path. The run produced a finite loss and took an optimizer step. The check also reproduced a tensor assignment error when the feature sequence deliberately exceeded the available labels. A follow-up CPU smoke test ran the public time-warping loader on generated clips. Equal-length clips produced finite features, valid labels and the expected mask. Unequal-length clips returned the expected batch tensor shapes. Real-video training results and segmentation quality remain unverified.

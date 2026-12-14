# Research dataset preparation

<a name="harmonizing-records-across-historical-extracts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In my first professional role, I prepared research datasets from sources that used different names for the same fields. I built collection and parsing jobs that could resume after interruptions, then cleaned the tabular exports.

When two extracts disagreed, keeping the source values made it possible to revisit a merge decision. The example shows one way to preserve that history.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Two research snapshots agree on identity and disagree on region. A simple “keep last” operation would lose the evidence needed to correct the disagreement.

| Source and row | Raw key | Region |
|---|---|---|
| Spring · 14 | profile_id = DEMO-7 | North |
| Autumn · 3 | record_key = DEMO-7 | West |

## A reversible merge

Map both key fields to `id`. In this example they share an identifier system. Emit one DEMO-7 record with both source rows, leave its resolved region empty and retain `North ← Spring/14` and `West ← Autumn/3` for review.

A newer file can repeat an older observation. Choosing West would require a reliable observation time or a source priority rule.

<a name="my-contribution"></a>

I tested duplicate removal on invented rows. The conflicting regions above extend that test to a case where choosing a single value would lose information.

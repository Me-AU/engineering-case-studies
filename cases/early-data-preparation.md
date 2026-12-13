# Harmonizing records across historical extracts

[Case library](../README.md)  /  Engineering note  ·  Fictional example

In my first professional role I helped decide how a research team could combine extracts that used different names for the same fields.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Two research snapshots agree on identity and disagree on region. A simple “keep last” operation would lose the evidence needed to correct the disagreement.

| Source and row | Raw key | Region |
|---|---|---|
| Spring · 14 | profile_id = DEMO-7 | North |
| Autumn · 3 | record_key = DEMO-7 | West |

## A reversible merge

Map both key fields to `id`. In this example they share an identifier system. Emit one DEMO-7 record with both source rows, leave its resolved region empty and retain `North ← Spring/14` and `West ← Autumn/3` for review.

A newer file can repeat an older observation. Choosing West would require a reliable observation time or a source priority rule.

<a name="verification"></a>

## My contribution

My work ran from source-specific collection and parsing through restartable processing and tabular cleanup. I tested duplicate removal with invented rows. The conflicting regions here extend that exercise to show how I would preserve an unresolved disagreement.

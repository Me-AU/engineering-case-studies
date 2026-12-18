# Preparing marketplace data for credit research

<a name="research-dataset-preparation"></a>

<a name="harmonizing-records-across-historical-extracts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In my first professional role, I prepared marketplace profile data for a team researching credit scoring for freelancers. I built restartable collection and parsing jobs, reconciled field names across sources and cleaned the tables for analysis. My work covered dataset preparation. The team could then investigate which fields were suitable for analysis. I make no claim about credit decisions or scoring accuracy.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In this illustration, two snapshots agree on identity and disagree on region. Keeping the last row would erase the earlier observation.

| Source and row | Raw key | Region |
|---|---|---|
| Spring · 14 | profile_id = DEMO-7 | North |
| Autumn · 3 | record_key = DEMO-7 | West |

## A reversible merge

Map both key fields to `id`. In this example they share an identifier system. Emit one DEMO-7 record with both source rows, leave its resolved region empty and retain `North ← Spring/14` and `West ← Autumn/3` for review.

A newer file can repeat an older observation. Choosing West would require a reliable observation time or a source priority rule.

<a name="my-contribution"></a>

I tested duplicate removal on invented rows. The conflicting regions above extend that test to a case where choosing a single value would lose information.

I returned to both problems in later projects. One involved [restarting collection across multiple states](batch-recovery.md). The other involved [reconciling product links with sales histories](marketplace-histories.md).

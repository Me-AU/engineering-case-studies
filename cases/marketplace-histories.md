# Marketplace sales intelligence

<a name="screening-111415-links-for-a-music-equipment-sales-study"></a>

<a name="cleaning-and-reconciling-transaction-histories"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A client wanted to rank music equipment by units sold and dollar volume. I screened **111,415 distinct marketplace links** and identified **6,718 distinct product links** in the category. Of those, **3,225** showed a sale in the 30-day window.

I collected transaction histories in parallel, reconciled retries and checked the final export for duplicate links. That let me separate products with no recorded sales from histories the collector still needed to retrieve.

[See how I counted retries and reconciled the two research datasets](https://me-au.github.io/engineering-case-studies/story-data.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Reconciling the archived run

The category screen wrote **111,541 attempt rows** for **111,415 distinct links**. The difference was 126 retries. Of those, six links belonged in the category and 120 fell outside it. Stopping at the first failure would have excluded six qualifying links.

| History in the 30-day window ending April 10, 2025 | Distinct product links |
|---|---:|
| At least one sale in the window | 3,225 |
| Earlier sales only | 3,233 |
| No sales history | 260 |
| **Total** | **6,718** |

The final export held 6,719 product rows. One link occurred twice. Counting it once brought the export into agreement with the category screen. The client could then rank the same set of products by units sold or dollar volume.

## How I count retries · a small example

In this invented ledger, I keep the date of the sale separate from the time the collector saved it.

A worker can finish a retry after the run summary has already counted a failure. I reconcile by **input ID** first, then order each input’s events by event time.

| Input | Attempts in order | Final state |
|---|---|---|
| A | 1 · saved | Complete |
| B | 1 · timeout, 2 · saved | Complete |
| C | 1 · incomplete history | Unresolved |

Three inputs generated four attempts, including one retry. Two histories are usable. C remains in the exception file. Counting failed attempts would incorrectly send B back for more work.

B’s second attempt returned May 3 before May 1. Its history starts on May 1 even though that event arrived last.

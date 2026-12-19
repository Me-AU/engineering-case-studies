# Ranking effects pedals by 30-day sales and revenue

<a name="measuring-demand-for-effects-pedals-from-marketplace-sales"></a>

<a name="marketplace-sales-intelligence"></a>

<a name="screening-111415-links-for-a-music-equipment-sales-study"></a>

<a name="cleaning-and-reconciling-transaction-histories"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A client wanted to know which effects pedals sold the most units and which generated the most revenue over 30 days. A sale could take the last active listing off the market. To include those products, I started with the product directory and collected transaction histories in parallel.

I screened **111,415 distinct marketplace links**. Of **6,718 distinct product links** in scope, **3,225** showed a sale during the period. The client could rank the same set of products by either measure.

[See how I counted retries and reconciled the two research datasets](https://me-au.github.io/engineering-case-studies/story-data.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Reconciling the archived run

The category screen wrote **111,541 attempt rows** for **111,415 distinct links**. The difference was 126 retries. **Six qualifying links** turned up on retry and 120 fell outside the category. I counted a page with no sales history separately from a page the collector had yet to retrieve.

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

# Screening 111,415 links for a music equipment sales study

<a name="cleaning-and-reconciling-transaction-histories"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a pipeline for a client who needed to compare sales activity across a category of music equipment. I screened **111,415 distinct product links**, collected histories in parallel and reconciled failed attempts before counting products with recent sales.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Reconciling the archived run

The category screen wrote **111,541 attempt rows** for **111,415 distinct links**. The difference was 126 retries. Of those, six links belonged in the category and 120 fell outside it. Counting the first failure as final would have dropped six products.

| History in the 30-day window ending April 10, 2025 | Distinct product links |
|---|---:|
| At least one sale in the window | 3,225 |
| Earlier sales only | 3,233 |
| No sales history | 260 |
| **Total** | **6,718** |

I found 6,719 rows in the product export. One link occurred twice. I used the distinct links to reconcile coverage before interpreting sales activity. The client could then compare products by units or dollar volume without mistaking a retry for another product.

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

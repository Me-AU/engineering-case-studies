# Real estate research across 4.2 million rows

<a name="real-estate-research-across-42-million-records"></a>

<a name="multi-million-row-data-acquisition"></a>

<a name="collecting-42-million-rows-across-two-cohorts"></a>

<a name="restartable-batch-data-collection"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A lender comparing real estate markets wanted to narrow the search by property and mortgage details before opening individual investor profiles. I designed the pipeline and delivered 24 filterable state files containing **4,210,184 rows** across two potentially overlapping cohorts.

I made each state an independent collection job. Its output file doubled as a record of progress. If a worker stopped, the other states kept running. On restart, the worker read the URLs already on disk and issued concurrent requests for the remainder.

**[Interrupt a job ↗](https://me-au.github.io/engineering-case-studies/batch.html)** · Interactive example with fictional inputs · [How I reconciled two research datasets](https://me-au.github.io/engineering-case-studies/story-data.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

**What the lender received** · Each file let the team narrow a market by property and mortgage details before reviewing individual profiles. The row total describes the records delivered. The two datasets can overlap, so the total cannot tell us how many distinct investors the lender reached.

## The original collection job

~~~mermaid
flowchart LR
 A[State input] --> B[Skip saved URLs]
 B --> C[Concurrent requests]
 C --> D[Parse and buffer]
 D --> E[State output]
 E -->|On restart| B
~~~

The dividing line was the last save. Even a successful response could require a second request if it was still in a memory buffer.

| Archived files | Input rows | Saved output rows |
|---|---:|---:|
| Cohort 1 · 14 inputs and 14 outputs | 1,448,801 | 1,435,184 |
| Cohort 2 · 10 inputs and 10 outputs | 2,831,085 | 2,775,000 |
| **Total** | **4,279,886** | **4,210,184** |

I counted nonempty CSV records after the header in each file. The two cohorts can overlap. The numbers describe file volume. They cannot tell us how many unique people the files cover or how many requests succeeded.

The weak point was the restart itself. If a worker could not read the saved file, it could repeat work.

## The crash test on synthetic data

I built a separate SQLite experiment that commits the rows and the checkpoint together. A worker disappears during batch 100. Which rows actually reached storage? The transaction protects local writes. An external request can still run twice.

[Run Batch Recovery](https://github.com/Me-AU/batch-recovery-demo) with the six-row CSV. Stop after one batch, resume, then replay. The number of new rows falls from **3 to 3 to 0**. A record waiting in memory cannot advance a checkpoint.

## What survived a process exit

![Progress across eight partitions at interruption and after restart](https://raw.githubusercontent.com/Me-AU/batch-recovery-demo/main/results/recovery.svg)

In the [million-row experiment](https://github.com/Me-AU/batch-recovery-demo/blob/main/results/million.json), 99 batches of 5,000 rows had committed. A child process exited after another 2,500 inserts in partition 3. The transaction never committed, so that partition’s cursor stayed at 60,000.

Resume from the stored cursor. The **505,000** rows written after restart already include those 2,500. Adding them again would inflate the total. A comparison with an uninterrupted database found no missing, extra or changed records. Replay added zero.

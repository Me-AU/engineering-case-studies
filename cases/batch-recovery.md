# Collecting 4.2 million rows across two cohorts

<a name="restartable-batch-data-collection"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a collection pipeline that saved **4,210,184 rows** across two cohorts. A single interruption could force an entire partition to run again. I split the input by state, ran requests concurrently and recorded progress in the output files themselves.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## The original collection job

Each state had its own input list. Workers retrieved records concurrently and buffered parsed rows for writing. When a run resumed, I read the saved URLs back from disk and used them to decide what still needed work.

| Archived files | Input rows | Saved output rows |
|---|---:|---:|
| Cohort 1 · 14 inputs and 14 outputs | 1,448,801 | 1,435,184 |
| Cohort 2 · 10 inputs and 10 outputs | 2,831,085 | 2,775,000 |
| **Total** | **4,279,886** | **4,210,184** |

I counted nonempty CSV records after the header in each file. The two cohorts can overlap. The numbers describe file volume. They cannot tell us how many unique people the files cover or how many requests succeeded.

The original approach depended on being able to read the saved file. If that read failed, a worker could repeat work. In the independent SQLite experiment below, I put the rows and the checkpoint in one transaction so I could test the failure precisely. That protects local writes. A request to an external service can still run twice.

## The crash test on synthetic data

A collection worker disappears during batch 100. The first question on restart is which rows actually reached storage.

[Run Batch Recovery](https://github.com/Me-AU/batch-recovery-demo) with the six-row CSV. Stop after one batch, resume, then replay. The number of new rows falls from **3 to 3 to 0**. A record waiting in memory cannot advance a checkpoint.

## What survived a process exit

![Progress across eight partitions at interruption and after restart](https://raw.githubusercontent.com/Me-AU/batch-recovery-demo/main/results/recovery.svg)

In the [million-row experiment](https://github.com/Me-AU/batch-recovery-demo/blob/main/results/million.json), 99 batches of 5,000 rows had committed. A child process exited after another 2,500 inserts in partition 3. The transaction never committed, so that partition’s cursor stayed at 60,000.

Resume from the stored cursor. The **505,000** rows written after restart already include those 2,500. Adding them again would inflate the total. A comparison with an uninterrupted database found no missing, extra or changed records. Replay added zero.

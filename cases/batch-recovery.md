# Restartable batch data collection

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

I designed a collection pipeline to resume from the records it had already saved.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A collection worker disappears during batch 100. The first question on restart is which rows actually reached storage.

[Run Batch Recovery](https://github.com/Me-AU/batch-recovery-demo) with the six-row CSV. Stop after one batch, resume, then replay. The number of new rows falls from **3 to 3 to 0**. A record waiting in memory cannot advance a checkpoint.

## What survived a process exit

![Progress across eight partitions at interruption and after restart](https://raw.githubusercontent.com/Me-AU/batch-recovery-demo/main/results/recovery.svg)

In the [million-row experiment](https://github.com/Me-AU/batch-recovery-demo/blob/main/results/million.json), 99 batches of 5,000 rows had committed. A child process exited after another 2,500 inserts in partition 3. The transaction never committed, so that partition’s cursor stayed at 60,000.

Resume from the stored cursor. The **505,000** rows written after restart already include those 2,500. Adding them again would inflate the total. A comparison with an uninterrupted database found no missing, extra or changed records. Replay added zero.

<a name="verification"></a>

## My contribution

I partitioned the input, ran retrieval concurrently and saved intermediate results so a restart could pick up where the last successful write ended. For this independent experiment I paired each batch with its checkpoint in one SQLite transaction. It uses synthetic rows and a single writer. External requests can still repeat.

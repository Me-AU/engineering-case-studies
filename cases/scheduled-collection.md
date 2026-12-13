# Scheduled collection with replay protection

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

At 09:32 two slots are due. That tells the collector **when** to run. It still needs item IDs to decide **what** to save.

![Rollback of the 09:15 write and recovery of both due slots at 09:32](https://raw.githubusercontent.com/Me-AU/persistent-job-scheduler/main/example/timeline.svg)

[Run the scheduler](https://github.com/Me-AU/persistent-job-scheduler) and inspect [the event log](https://github.com/Me-AU/persistent-job-scheduler/blob/main/example/run.json).

- A and B are already stored when the 09:15 write fails after inserting C. The exception rolls back C and the slot advance.
- On restart the 09:15 snapshot contains B and C. Save only C.
- The 09:30 snapshot contains C and D. Save only D. The next slot is 09:45, so a repeat at 09:32 adds nothing.

Blindly marking 09:15 complete on entry could lose C if it never appeared again.

<a name="verification"></a>

## My contribution

I worked on scheduling, persistence and recovery for a monitor. The independent SQLite example uses a simulated clock. Its tests also terminate a process during a write and check the next due slot on restart. The transaction covers local state only.

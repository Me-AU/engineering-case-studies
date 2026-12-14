# Scheduled collection with replay protection

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a recurring opportunity monitor that collected listings, applied filters and prepared notifications. I worked through scheduling, persistence, recovery and the tests for each. After a restart, the monitor needed to catch up without treating every listing as new.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

At 09:32 two slots are due. That tells the collector **when** to run. It still needs item IDs to decide **what** to save.

![Rollback of the 09:15 write and recovery of both due slots at 09:32](https://raw.githubusercontent.com/Me-AU/persistent-job-scheduler/main/example/timeline.svg)

[Run the scheduler](https://github.com/Me-AU/persistent-job-scheduler) and inspect [the event log](https://github.com/Me-AU/persistent-job-scheduler/blob/main/example/run.json).

- A and B are already stored when the 09:15 write fails after inserting C. The exception rolls back C and the slot advance.
- On restart the 09:15 snapshot contains B and C. Save only C.
- The 09:30 snapshot contains C and D. Save only D. The next slot is 09:45, so a repeat at 09:32 adds nothing.

Blindly marking 09:15 complete on entry could lose C if it never appeared again.

<a name="my-contribution"></a>

## From a scheduled run to a notification

The monitor had to decide when to run, which listings met the filters and whether an item had already appeared. I kept the schedule and item history separate. If a notification fails, a record in the local database alone cannot establish that the recipient saw it.

The public test stops a process during a write and checks the next due slot on restart. The simulated clock makes the delay repeatable without contacting a listing service.

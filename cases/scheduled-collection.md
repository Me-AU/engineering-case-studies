# Persistent monitoring and alerts

<a name="scheduled-collection-with-replay-protection"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

After an outage, a monitor can miss a short-lived opportunity or keep telling someone about a listing they already saw. I built a recurring monitor that scheduled searches, filtered the results, saved matching opportunities and prepared notifications.

Recovery depends on two separate histories. Which searches were due? Which listings had the monitor already saved?

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Restarting at 09:32

I isolated the scheduling problem in a public replay with a simulated clock and fictional snapshots. At restart, two searches are overdue. Both contain C.

![Rollback of the 09:15 write and recovery of both due slots at 09:32](https://raw.githubusercontent.com/Me-AU/persistent-job-scheduler/main/example/timeline.svg)

[Run the scheduler](https://github.com/Me-AU/persistent-job-scheduler) and inspect [the event log](https://github.com/Me-AU/persistent-job-scheduler/blob/main/example/run.json).

| Clock | Search due | Snapshot | What survives |
|---|---|---|---|
| 09:00 | 09:00 | A, B | Save A and B. |
| 09:15 | 09:15 | B, C | An exception after inserting C rolls back the write. |
| 09:32 | 09:15 | B, C | Skip B and save C. |
| 09:32 | 09:30 | C, D | Skip C and save D. |
| 09:32 again | 09:45 | — | Nothing is due. |
| 09:45 | 09:45 | Includes E | Save E. The next search is due at 10:00. |

Marking 09:15 complete when the search starts would lose the chance to recover that snapshot. In this particular trace C gets a second chance at 09:30. A listing that appeared only once would have no such protection.

<a name="my-contribution"></a>

## From a scheduled run to a notification

In the original monitor, a scheduled search was just the start. The filters determined which listings mattered. The saved item history helped decide which matches warranted a notification. A local record alone could never tell me whether a message reached its recipient.

### What the scheduler guarantees

In the public Python replay, I used one SQLite transaction per slot. New item IDs, the receipt and the next due time commit together. A missing snapshot leaves a slot due. A valid empty snapshot advances the schedule.

I also tested a separate process exiting midway through a write. On restart, the previous commit survives and the interrupted slot is still due. Recovery assumes that historical snapshots are available. A live listing that disappears before collection cannot be reconstructed from a clock.

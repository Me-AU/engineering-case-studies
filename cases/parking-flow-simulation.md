# Simulating driver wait times in AnyLogic

<a name="modeling-parking-queues-in-anylogic"></a>

<a name="discrete-event-simulation"></a>

<a name="tracing-vehicle-arrivals-through-a-parking-simulation"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

My university team built a discrete-event parking simulation in AnyLogic. I worked on routing vehicles from arrival through parking and departure.

A full car park can have one driver waiting outside or twenty. To estimate the delay, we needed to track when each driver joined the queue and when a departing vehicle freed a space. The hand calculation below follows one waiting driver.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

**A hand calculation with two spaces** · The first two arrivals park immediately. The third driver waits until someone leaves.

| Minute | Event | Parked | Occupied | Waiting |
|---|---|---|---:|---:|
| 0 | A arrives | A | 1 | 0 |
| 1 | B arrives | A, B | 2 | 0 |
| 2 | C arrives | A, B | 2 | 1 |
| 5 | A leaves | B, C | 2 | 0 |

With a first-in, first-out queue and instant admission, C waits **5 − 2 = 3 minutes**. Occupancy stays at two during the handover. Counting occupied spaces alone would conceal the delay.

<a name="my-contribution"></a>

The figures above illustrate queue behavior independently of the AnyLogic model.

[Follow another queue through a delay](scheduled-collection.md). In a separate scheduling example, a worker has to catch up on two searches after a restart.

# Modeling parking queues in AnyLogic

<a name="discrete-event-simulation"></a>

<a name="tracing-vehicle-arrivals-through-a-parking-simulation"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Two parking facilities can both be full while one has a single driver waiting and the other has twenty. To measure the delay, we needed to follow individual vehicles through the queue.

My university team built a discrete-event model of a parking facility in AnyLogic. I worked on the vehicle flow from arrival and routing through parking and departure. In the example below, the key event is the moment a waiting driver can enter.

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

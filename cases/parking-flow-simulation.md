# Discrete-event simulation

<a name="tracing-vehicle-arrivals-through-a-parking-simulation"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

My university team modeled a parking facility in AnyLogic. I worked on the full path from vehicle arrivals and routing through parking and departure.

Once the last space fills, an occupancy chart looks the same whether one driver is waiting or twenty. To study the delay we also had to follow the queue outside.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Two parking spaces can absorb two arrivals a minute apart. The third driver waits until someone leaves.

| Minute | Event | Parked | Queue |
|---|---|---|---|
| 0 | A arrives | A | — |
| 1 | B arrives | A, B | — |
| 2 | C arrives | A, B | C |
| 5 | A leaves | B, C | — |

With a first-in, first-out queue and instant admission, C waits **5 − 2 = 3 minutes**. Occupancy stays at two during the handover. Counting occupied spaces alone would conceal the delay.

<a name="my-contribution"></a>

I calculated the two-space example by hand. It illustrates the queue independently of the AnyLogic model.

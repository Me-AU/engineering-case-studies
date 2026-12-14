# Discrete-event simulation

<a name="tracing-vehicle-arrivals-through-a-parking-simulation"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A full parking lot looks the same on an occupancy chart whether one driver is waiting or twenty.

My university team modeled parking in AnyLogic. I worked through vehicle arrivals, routing, movement and departures to study what happened to the queue when every space was occupied.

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

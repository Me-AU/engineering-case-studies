# Tracing vehicle arrivals through a parking simulation

[Case library](../README.md)  /  Project note  ·  Fictional example

I co-designed an AnyLogic simulation for a university project, following vehicles from arrival through routing, movement and departure.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Two parking spaces can absorb two arrivals a minute apart. The third driver waits until someone leaves.

| Minute | Event | Parked | Queue |
|---|---|---|---|
| 0 | A arrives | A | — |
| 1 | B arrives | A, B | — |
| 2 | C arrives | A, B | C |
| 5 | A leaves | B, C | — |

With a first-in, first-out queue and instant admission, C waits **5 − 2 = 3 minutes**. Occupancy stays at two during the handover. Counting occupied spaces alone would conceal the delay.

<a name="verification"></a>

## My contribution

One question I wanted to make visible was how a full lot could conceal a queue. I calculated this example by hand to show that effect. The waiting time is illustrative and independent of any site measurement.

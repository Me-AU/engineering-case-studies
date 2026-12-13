# Tracing vehicle arrivals through a parking simulation

[Case library](../README.md)  /  Project note  ·  Fictional example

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

I worked on a university parking simulation in AnyLogic. The model includes vehicle sources, route decisions, movement and exits. This is a hand calculation to illustrate a queue, independent of a calibrated simulation or site measurement.

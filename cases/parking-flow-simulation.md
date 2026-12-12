# Tracing vehicle arrivals through a parking simulation

[All engineering case studies](../README.md)

Peak demand can fill a parking area even when daily arrivals look manageable. Individual arrival and departure events explain when capacity pressure occurs.

## My contribution

I worked on a university simulation project. The surviving AnyLogic model contains car sources, route decisions, movement and disposal blocks.

## Architecture

The project represents cars moving through a modeled parking environment as individual events. The illustrative scenario below strips the model down to a small capacity limit so the event sequence is visible.

```mermaid
flowchart LR
    A["Vehicle arrival"]
    B["Route decision"]
    C["Movement and occupancy"]
    D["Departure"]
    E["Capacity and wait review"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Two spaces. Cars arrive at minutes 0, 1 and 2. The first car leaves at minute 5. |
| Processing | The first two cars occupy the available spaces. The miniature policy queues the third car until the departure. |
| Expected output | The third car parks at minute 5 and waits three minutes. The rate of arrivals alone would not show that wait. |

## What the design enables

An event trace makes it possible to compare parking rules or arrival patterns and see which vehicles experience a queue.

## Verification

Static inspection verified the AnyLogic project and named simulation blocks. The numbers are an independent example. Model calibration, full execution and site-level conclusions were outside the audit.

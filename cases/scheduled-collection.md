# Scheduled collection with replay protection

[All engineering case studies](../README.md)

A recurring feed can repeat the same item, while a restart can leave the collector behind schedule.

## My contribution

I worked on the monitor across scheduling, persistence, and recovery.

## Architecture

A schedule determines when collection is due. Stable item identities let persisted state distinguish new work from a replayed item. Recovery refers to the saved state to determine what needs to run after an interruption.

```mermaid
flowchart LR
    A["Run schedule"]
    B["Collect feed snapshot"]
    C["Match persisted item identities"]
    D["Process unseen items"]
    E["Save run state"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | The 09:00 snapshot contains `item-42`. The following run is missed. |
| Processing | After restart, the available snapshot contains `item-42` and `item-43`. |
| Expected output | The recovery run marks `item-42` as seen and processes `item-43` once. |

## What the design enables

The persisted schedule and item identities provide separate answers to two questions: whether the job should run and which records it should process.

## Verification

Six targeted offline fixture tests passed for scheduling and recovery. Live feeds and notification services were outside those tests.

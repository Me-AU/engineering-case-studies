# Separating operating baselines from forecasts

[All engineering case studies](../README.md)

Industrial telemetry can support two different questions. What would be expected under the present operating conditions? What value will we observe at a future timestamp?

## My contribution

I contributed to the industrial analytics work. The inspected checkouts include an operating-behavior experiment and a distinct forecasting experiment.

## Architecture

The behavior work models observed operation from prepared signals. The forecasting notebook explores shifted labels and lagged values. The analysis has to keep feature time and target time visible, especially when both experiments appear in the same portfolio.

```mermaid
flowchart LR
    A["Timestamped signals"]
    B["Time-aligned features"]
    C["Operating baseline or forecast"]
    D["Compare with observations"]
    E["Review error"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | A fabricated reading of 8.0 at 10:00. An illustrative same-time baseline is 8.4, and a separate 15-minute forecast is 8.7. |
| Processing | Compare 8.0 with the baseline for 10:00. Score the separate forecast after the 10:15 reading of 9.1 arrives. |
| Expected output | With residual defined as observed minus expected, the same-time residual is −0.4 and the later forecast residual is +0.4. |

[Read the companion telemetry preparation case](industrial-telemetry.md)

## What the design enables

Recording the timestamp attached to each prediction makes the two errors comparable to the right observation. It also gives reviewers a way to check for information leaking across a forecast boundary.

## Verification

Notebook source supports the distinction between the two workstreams. The public numbers are an arithmetic walkthrough. Held-out accuracy, comparative baselines, and deployment were outside the verification.

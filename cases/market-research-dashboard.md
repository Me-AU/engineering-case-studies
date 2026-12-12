# Explaining a multi-timeframe market screen

[All engineering case studies](../README.md)

A screen can compress a long price history into one row. The hard part is making that row traceable to the bars and time windows that produced it.

## My contribution

I contributed to the Python dashboard, including changes to the analytical application. I also reviewed the archive for a separate chart-pattern and notification prototype.

## Architecture

The dashboard joined market-data inputs, indicator calculations and a sortable review surface. The reviewed variants included a Python and Eel interface. A separate prototype explored pattern detection and notification. Its saved inference artifacts represent a distinct experiment.

```mermaid
flowchart LR
    A["Market bars"]
    B["Window calculations"]
    C["Screen results"]
    D["Chart explanation"]
    E["Research export"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Six invented closing values for `DEMO-A`: 10, 11, 9, 10, 12, 14. |
| Processing | Compute a trailing 2-bar mean once two bars exist and a trailing 4-bar mean once four exist. The last two means are 13 and 11.25. |
| Expected output | The illustrative filter `2-bar mean > 4-bar mean` includes the sixth bar. The chart shows where each mean came from. |

![Six invented market closes with two trailing means and both end values labeled](../assets/market-screen-example.png)

The plotted calculation is illustrative and uses invented prices.

## What the design enables

A review row can point back to its underlying series and derived values. The same row can be inspected later from an export.

## Verification

The retained files include dated histories, indicator snapshots and a screen export. Changes attributable to me appear in the dashboard application. The separate notifier has prototype source and sample inference artifacts. Live data operation, accuracy, and investment results were outside the audit.

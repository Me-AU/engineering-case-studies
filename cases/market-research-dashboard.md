# Explaining a multi-timeframe market screen

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

The screen admits DEMO-A on the fifth bar. Step back one observation to see why the same filter excluded it.

[Download the chart replay](../demos/window-replay.html) and open the saved file in your browser.

![A dashed line marks the first included bar. The final means are 13 and 11.25.](../assets/window-replay.png)

Start at bar 1. Each step shows only closes available through that bar. The filter needs both means before making a decision.

| Through bar | Last two | Last four | Short above long? |
|---|---|---|---|
| 4 | 9.5 | 10 | No |
| 5 | 11 | 10.5 | Yes |
| 6 | 13 | 11.25 | Yes |

Check the last row with `(12 + 14) / 2` and `(9 + 10 + 12 + 14) / 4`. These calculations describe a screen on six invented values.

<a name="verification"></a>

## My contribution

I contributed to a Python dashboard that combined data, indicators and a sortable review view. A separate prototype explored pattern detection and notifications. The replay isolates the window calculation and makes no prediction or investment claim.

# Futures screening and financial chart analysis

<a name="financial-market-research-across-timeframes"></a>

<a name="financial-market-analytics"></a>

<a name="building-a-multi-timeframe-market-dashboard"></a>

<a name="explaining-a-multi-timeframe-market-screen"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a Python dashboard using Interactive Brokers data to help an independent trader screen futures across timeframes. A contract could be rising over one interval and falling over another. The trader could compare both moves in a sortable watchlist, inspect each indicator and export the results to CSV.

I mapped futures contracts to exchanges and kept changes over different timeframes in separate columns. The saved price histories contained **7,177 dated observations across nine symbols**. Keeping the price histories made it possible to check an exported signal against the observations behind it.

**[Inspect the dashboard ↗](https://me-au.github.io/engineering-case-studies/market.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Screening a list of symbols

I needed to know which exchange to query for each futures contract before I could request its history. Once I had that history, I could recalculate indicators, change the sort order and check an exported value against the same observations without fetching the prices again.

In the [interactive watchlist](https://me-au.github.io/engineering-case-studies/market.html), I paired six daily closes with invented hourly observations. Select BIRCH to see its fictional June contract, BIR-M7, mapped to Grove Exchange. On day 6 the final hour rises from 20 to 21, even as the day closes one point below the previous day.

Choose **Opposite 1h and 1d moves** to isolate BIRCH. Switch between **Hourly** and **Daily** to see how the two series share their last close. **Export CSV** saves the filtered rows, including the exchange, contract and prices behind each change.

The smaller [standalone three-symbol example](../demos/market-screen.html) uses only the daily series and two lookbacks. Download it and open it locally to reproduce this table.

| Symbol at observation 6 | One interval | Four intervals | Interpretation |
|---|---:|---:|---|
| ALTO | +2 | +5 | Both rising |
| BIRCH | −1 | +3 | Short move down, longer move up |
| COVE | −2 | −4 | Both falling |

### Following BIRCH into an export

Select BIRCH. Its six closes are 17, 18, 20, 19, 22 and 21. The latest close is one point below 22 and three above 18. Step back to observation 5 and both moves are positive, +3 and +5. That change of direction is why I kept the individual columns visible.

These selected columns from the interactive example’s day 6 export show the two daily calculations.

| Symbol | Observation | Close | Prior close | Four intervals ago | One-interval change | Four-interval change |
|---|---:|---:|---:|---:|---:|---:|
| BIRCH | 6 | 21 | 22 | 18 | −1 | +3 |

## A separate computer vision prototype for financial charts

The trader also wanted to investigate shapes such as triangles and head-and-shoulders formations. I explored labeled charts and prototyped a detector that takes a chart image and marks a candidate region. The monitoring prototype and saved model weights document that work. I have no validated live detection rate or trading performance to report.

The moving-average replay below uses only numerical closing prices. It illustrates an indicator calculation independently of the image detector.

<details>
<summary>Technical note · How the moving-average filter works</summary>

## Replaying a moving average

[Open the rolling-window replay](https://me-au.github.io/engineering-case-studies/window.html). The screen admits DEMO-A on the fifth bar. Step back one observation to see why the same filter excluded it.

[Download the chart replay](../demos/window-replay.html) and open the saved file in your browser.

![A dashed line marks the first included bar. The final means are 13 and 11.25.](../assets/window-replay.png)

Start at bar 1. Each step shows only closes available through that bar. The filter needs both means before making a decision.

| Through bar | Last two | Last four | Short above long? |
|---|---|---|---|
| 4 | 9.5 | 10 | No |
| 5 | 11 | 10.5 | Yes |
| 6 | 13 | 11.25 | Yes |

Check the last row with `(12 + 14) / 2` and `(9 + 10 + 12 + 14) / 4`.

</details>

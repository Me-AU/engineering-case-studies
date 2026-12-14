# Financial market analytics

<a name="building-a-multi-timeframe-market-dashboard"></a>

<a name="explaining-a-multi-timeframe-market-screen"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a Python dashboard that let a researcher compare the same instrument across multiple timeframes. The saved histories included **7,177 dated observations across nine symbols**.

I mapped futures contracts to exchanges, collected historical prices and calculated the indicators behind the sortable screen and exports. A short-term fall and a longer-term rise could then be inspected side by side.

**[Inspect the dashboard ↗](https://me-au.github.io/engineering-case-studies/market.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Screening a list of symbols

I kept the market data, indicator calculations and export separate. That let me inspect the saved history behind a result instead of fetching the market again. A futures request also needed a contract and exchange mapping before the data request could run.

For a small reproducible version, I built a [three-symbol screen](../demos/market-screen.html). Download it and open it locally. It compares the most recent move with the change over four intervals. Pick a row to inspect the closes behind it, then step back one observation. Every price is invented.

| Symbol at observation 6 | One interval | Four intervals | Interpretation |
|---|---:|---:|---|
| ALTO | +2 | +5 | Both rising |
| BIRCH | −1 | +3 | Short move down, longer move up |
| COVE | −2 | −4 | Both falling |

BIRCH is the reason I prefer showing the components. A combined score would hide a reversal. The original dashboard also used multiple timeframes. This example uses two lookbacks on the same series to isolate the display decision. I explored pattern detection and notifications in a separate prototype. The screen here explains indicator calculations only. These screens describe historical observations only.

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

Check the last row with `(12 + 14) / 2` and `(9 + 10 + 12 + 14) / 4`. These calculations describe a screen on six invented values.

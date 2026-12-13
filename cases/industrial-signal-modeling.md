# Separating operating baselines from forecasts

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

I designed industrial analyses to compare current operating behavior with a baseline and forecast future readings.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

At midnight the meter reads **56.251 kW**. There are two useful comparisons, depending on when the estimate was made.

| Estimate | Issued UTC | kW | Actual minus estimate |
|---|---|---|---|
| Forecast | 23:45 | 53.801 | +2.450 |
| Operating baseline | 00:00 | 57.635 | −1.384 |

The forecast uses earlier readings. The baseline can already see the current load. Put both at **00:00 on January 8** on the chart so each error refers to the same observation.

![Synthetic readings and time-aligned estimates on the held-out day](https://raw.githubusercontent.com/Me-AU/telemetry-baselines/main/results/holdout.svg)

[Reproduce the experiment](https://github.com/Me-AU/telemetry-baselines) · [Inspect each timestamp](https://github.com/Me-AU/telemetry-baselines/blob/main/results/estimates.csv) · [Check the missing intervals](industrial-telemetry.md)

Across 87 common timestamps the forecast’s mean absolute error is 1.1347 kW versus 1.6043 for carrying the last reading forward. The same-time baseline answers a different question.

<a name="verification"></a>

## My contribution

I aligned each estimate with its target reading and checked that no forecast could see a later input. The figures describe one simulated day.

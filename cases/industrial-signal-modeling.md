# Solar power modeling and short-term forecasts

<a name="separating-operating-baselines-from-forecasts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I worked on solar plant telemetry from data preparation and feature selection through model comparison. I built an operating baseline to estimate what a plant should produce under the conditions we could see. Forecasting the next reading was a separate task with a stricter cutoff for the inputs.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Modeling solar plant behavior

For the original operating model I first decided which periods represented healthy operation. I used performance and sensor checks to exclude unsuitable readings, looked for weather measurements repeated across inverters and examined how the remaining variables related to power output.

I compared polynomial and regularized regression, support vector regression, random forests and gradient boosting. Plane-of-array irradiance was the strongest input. I chose a random forest after comparing absolute and percentage errors. That choice belonged to the operating model. A forecast needs its own evaluation because it cannot use measurements that arrive with the target.

The public experiment uses generated load and power readings so the timing rules can be checked independently. The errors below describe that simulated day only.

## A controlled comparison on generated readings

At midnight the meter reads **56.251 kW**. There are two useful comparisons, depending on when the estimate was made.

| Estimate | Issued UTC | kW | Actual minus estimate |
|---|---|---|---|
| Forecast | 23:45 | 53.801 | +2.450 |
| Operating baseline | 00:00 | 57.635 | −1.384 |

The forecast uses earlier readings. The baseline can already see the current load. Put both at **00:00 on January 8** on the chart so each error refers to the same observation.

![Synthetic readings and time-aligned estimates on the held-out day](https://raw.githubusercontent.com/Me-AU/telemetry-baselines/main/results/holdout.svg)

[Reproduce the experiment](https://github.com/Me-AU/telemetry-baselines) · [Inspect each timestamp](https://github.com/Me-AU/telemetry-baselines/blob/main/results/estimates.csv) · [Check the missing intervals](industrial-telemetry.md)

Across 87 common timestamps the forecast’s mean absolute error is 1.1347 kW versus 1.6043 for carrying the last reading forward. The same-time baseline answers a different question.

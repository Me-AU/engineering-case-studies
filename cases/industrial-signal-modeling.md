# Solar PV behavioral digital twin

<a name="solar-power-modeling-and-short-term-forecasts"></a>

<a name="separating-operating-baselines-from-forecasts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

How much power should a solar plant be producing under the conditions measured right now? That was the question behind the behavioral digital twin I developed from SCADA telemetry.

I took the model from raw sensor feeds through the choice of a healthy operating baseline. I also worked on forecasting, where the time at which a reading becomes available changes what the model can use.

**[Explore the readings ↗](https://me-au.github.io/engineering-case-studies/solar.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Modeling solar plant behavior

A plant can produce less power because sunlight has fallen or because its behavior has changed. A reference built from periods of poor performance would teach the model to expect that shortfall.

| Modeling decision | Why it mattered |
|---|---|
| Filter using performance and sensor checks | Fit the baseline on periods representative of healthy operation. |
| Check weather values shared across inverters | Avoid treating copies of the same measurement as independent weather observations. |
| Compare irradiance, module temperature and other inputs | Identify which measurements carried useful information about power output. |
| Examine the residual | Separate the measured output from the level expected under those conditions. |

A residual can prompt investigation. It cannot establish the cause of a fault on its own.

I compared polynomial and regularized regression, support vector regression, random forests and gradient boosting. Plane-of-array irradiance was the strongest input. I selected a random forest because it combined competitive mean absolute error with the lowest mean absolute percentage error in the project comparison. That choice belonged to the operating model. A forecast needs its own evaluation because it cannot use measurements that arrive with the target.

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

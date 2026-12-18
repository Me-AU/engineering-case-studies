# Solar PV behavioral digital twin

<a name="solar-power-modeling-and-short-term-forecasts"></a>

<a name="separating-operating-baselines-from-forecasts"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A cloudy day and an underperforming solar plant can produce similar power curves. I built a behavioral digital twin from SCADA telemetry to estimate how much power a healthy plant would generate in the same weather. Operators could then check for a persistent gap between expected and measured output.

A model trained on weeks of poor performance can learn to expect the shortfall. I selected healthy operating periods, compared sensor inputs and evaluated five models. Irradiance on the plane of the panels was the strongest input. A random forest gave the lowest mean absolute percentage error.

**[Explore the readings ↗](https://me-au.github.io/engineering-case-studies/solar.html)** · Interactive example with fictional inputs · [Why the operating model and the forecast use different inputs](https://me-au.github.io/engineering-case-studies/story-solar.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## Modeling solar plant behavior

I checked the sensor data before using a period as a reference. Several inverters could share a single weather measurement.

| Modeling decision | Why it mattered |
|---|---|
| Filter using performance and sensor checks | Fit the baseline on periods representative of healthy operation. |
| Check weather values shared across inverters | Avoid treating copies of the same measurement as independent weather observations. |
| Compare irradiance, module temperature and other inputs | Identify which measurements carried useful information about power output. |
| Examine the residual | Separate the measured output from the level expected under those conditions. |

If measured output falls below the reference, the residual gives an operator a reason to investigate. It cannot identify a fault on its own.

I compared polynomial regression, regularized regression, support vector regression, random forests and gradient boosting. The random forest also had competitive mean absolute error, which supported my choice for the operating model. Forecasting required a separate evaluation because the model could only use measurements available when it issued each prediction.

## A controlled comparison on generated readings

The public experiment uses generated load and power readings so the timing rules can be checked independently. The errors below describe that simulated day only.

At midnight the meter reads **56.251 kW**. There are two useful comparisons, depending on when the estimate was made.

| Estimate | Issued UTC | kW | Actual minus estimate |
|---|---|---|---|
| Forecast | 23:45 | 53.801 | +2.450 |
| Operating baseline | 00:00 | 57.635 | −1.384 |

The forecast uses earlier readings. The baseline can already see the current load. Put both at **00:00 on January 8** on the chart so each error refers to the same observation.

![Synthetic readings and time-aligned estimates on the held-out day](https://raw.githubusercontent.com/Me-AU/telemetry-baselines/main/results/holdout.svg)

[Reproduce the experiment](https://github.com/Me-AU/telemetry-baselines) · [Inspect each timestamp](https://github.com/Me-AU/telemetry-baselines/blob/main/results/estimates.csv) · [Check the missing intervals](industrial-telemetry.md)

Across 87 common timestamps the forecast’s mean absolute error is 1.1347 kW versus 1.6043 for carrying the last reading forward. The same-time baseline answers a different question.

# Preparing solar SCADA data for forecasting

<a name="scada-time-series-engineering"></a>

<a name="preparing-industrial-telemetry-for-analysis"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A forecast target three rows ahead moves farther into the future when a sensor skips a reading. Filling the gap with the next measurement creates a different problem. It can give the model information that was unavailable when the forecast was issued.

I built a SCADA pipeline to clean solar plant readings, check timestamps and prepare forecasting windows. In the original notebook I used values from one and two rows back to predict power three rows ahead. Checking the timestamps was how I could tell what time interval those rows actually covered.

The public example uses a separate, simpler rule. On a simulated quarter-hour grid, each target requires its two immediately preceding readings.

**[Explore the readings ↗](https://me-au.github.io/engineering-case-studies/solar.html)** · Interactive example with fictional inputs · [How the solar models use time](https://me-au.github.io/engineering-case-studies/story-solar.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

My simulated example omits the 04:30 reading. The next one, at 04:45, is 67.405 kW. Leaving the gap open rules out **three forecast windows** for a model that needs two prior readings and a target.

[Inspect the clean grid](https://github.com/Me-AU/telemetry-baselines/blob/main/results/clean.csv) at 04:30 UTC on January 8. The timestamp exists. Its load and power cells stay blank.

## Count observations before building windows

1. Start with [383 arrivals](https://github.com/Me-AU/telemetry-baselines/blob/main/results/raw.csv). Keep the first arrival per timestamp, dropping seven repeats.
2. Place 376 measurements on the 384 expected quarter hours. Leave eight gaps.
3. Require a target and its two predecessors. The missing 04:30 observation rules out 04:30, 04:45 and 05:00. The next complete window ends at 05:15.

Three isolated gaps on the final day leave **87 of 96** timestamps for [comparing the two estimates](industrial-signal-modeling.md).

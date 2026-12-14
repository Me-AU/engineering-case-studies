# SCADA time-series engineering

<a name="preparing-industrial-telemetry-for-analysis"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Before modeling solar output I built a pipeline to clean SCADA readings, check timestamps and assemble consecutive observations for training.

One missing quarter hour can affect several training examples. The replay shows how filling that gap from the next reading would give a forecast access to a future measurement.

**[Explore the readings ↗](https://me-au.github.io/engineering-case-studies/solar.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

In the simulated data, the 04:30 reading is missing. The next one, at 04:45, is 67.405 kW. Copying it backward would give a forecast access to a future measurement.

[Inspect the clean grid](https://github.com/Me-AU/telemetry-baselines/blob/main/results/clean.csv) at 04:30 UTC on January 8. The timestamp exists. Its load and power cells stay blank.

## Count observations before building windows

1. Start with [383 arrivals](https://github.com/Me-AU/telemetry-baselines/blob/main/results/raw.csv). Keep the first arrival per timestamp, dropping seven repeats.
2. Place 376 measurements on the 384 expected quarter hours. Leave eight gaps.
3. Require a target and its two predecessors. The missing 04:30 observation rules out 04:30, 04:45 and 05:00. The next complete window ends at 05:15.

Three isolated gaps on the final day leave **87 of 96** timestamps for [comparing the two estimates](industrial-signal-modeling.md).

# Preparing industrial telemetry for analysis

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

I built the data preparation workflow for industrial sensor analysis around a simple rule. A forecast can use only the readings available when it is issued.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A 04:30 reading is missing. The next one, at 04:45, is 67.405 kW. Copying it backward would give a forecast access to a future measurement.

[Inspect the clean grid](https://github.com/Me-AU/telemetry-baselines/blob/main/results/clean.csv) at 04:30 UTC on January 8. The timestamp exists. Its load and power cells stay blank.

## Count observations before building windows

1. Start with [383 arrivals](https://github.com/Me-AU/telemetry-baselines/blob/main/results/raw.csv). Keep the first arrival per timestamp, dropping seven repeats.
2. Place 376 measurements on the 384 expected quarter hours. Leave eight gaps.
3. Require a target and its two predecessors. The missing 04:30 observation rules out 04:30, 04:45 and 05:00. The next complete window ends at 05:15.

Three isolated gaps on the final day leave **87 of 96** timestamps for [comparing the two estimates](industrial-signal-modeling.md).

<a name="verification"></a>

## My contribution

I checked the original timestamps before building input windows. In this separate experiment I introduced repeats and gaps to show how they change the available training and evaluation windows. Keeping the first arrival is a rule I chose for this fixture.

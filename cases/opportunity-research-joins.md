# Keeping opportunity and company research aligned

[Case library](../README.md)  /  Project note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Only the second posting has a research match. An inner join would make the first one disappear.

| Before | After | Company key |
|---|---|---|
| JOB-1 | JOB-1 | Unresolved |
| JOB-2 | JOB-2 | CO-9 |

I attach an input position before matching. Sort the result back into that order and compare the full ID sequence with the input. A count alone would miss a substitution.

The company export can now contain `CO-9 → North Works`. The separate recruiter export can hold `R-3 → CO-9 · tentative`. There is no evidence connecting R-3 to JOB-2. Keeping those tables separate prevents that inference.

<a name="verification"></a>

## My contribution

I consolidated job discoveries and joined them to company research. I checked that a saved enrichment run preserved posting URLs in order and inspected the separate company and recruiter exports.

# Job market research

<a name="keeping-opportunity-and-company-research-aligned"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I collected job postings and joined company research to each vacancy. I kept the original posting URLs in sequence and used them to check the enriched file.

When a lookup failed, the vacancy still needed its own row. Otherwise every company below that gap could end up beside the wrong job.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Keeping unmatched postings · illustrative example

Only the second posting has a research match. An inner join would make the first one disappear.

| Before | After | Company key |
|---|---|---|
| JOB-1 | JOB-1 | Unresolved |
| JOB-2 | JOB-2 | CO-9 |

I attach an input position before matching. Sort the result back into that order and compare the full ID sequence with the input. A count alone would miss a substitution.

The company export can now contain `CO-9 → North Works`. The separate recruiter export can hold `R-3 → CO-9 · tentative`. There is no evidence connecting R-3 to JOB-2. Keeping those tables separate prevents that inference.

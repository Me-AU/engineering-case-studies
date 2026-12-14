# Job market research

<a name="keeping-opportunity-and-company-research-aligned"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

One missing company lookup can shift every result below it if a spreadsheet assumes that both lists have the same order.

I collected job postings and joined company research to each vacancy. To catch shifts, I compared the entire sequence of posting URLs before and after the join.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Keeping unmatched postings · illustrative example

Only the second posting has a research match. An inner join would make the first one disappear.

| Before | After | Company key |
|---|---|---|
| JOB-1 | JOB-1 | Unresolved |
| JOB-2 | JOB-2 | CO-9 |

For this example I would give each posting an input position, restore that order after the join and check for JOB-1 followed by JOB-2. A row count alone would miss a substitution.

The company export can now contain `CO-9 → North Works`. The separate recruiter export can hold `R-3 → CO-9 · tentative`. There is no evidence connecting R-3 to JOB-2. Keeping those tables separate prevents that inference.

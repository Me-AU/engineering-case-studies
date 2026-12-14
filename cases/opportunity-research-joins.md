# Job market research

<a name="keeping-opportunity-and-company-research-aligned"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

When I joined company research to job postings, I compared the full sequence of posting URLs before and after the join. A missing lookup should leave one vacancy unresolved and every other vacancy in place.

Even a spreadsheet with the right number of rows might attach a company to the wrong posting. Here is the smallest example I use to check the order.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Keeping unmatched postings · illustrative example

Only the second posting has a research match. An inner join would make the first one disappear.

| Before | After | Company key |
|---|---|---|
| JOB-1 | JOB-1 | Unresolved |
| JOB-2 | JOB-2 | CO-9 |

For this example I would give each posting an input position, restore that order after the join and check for JOB-1 followed by JOB-2. A row count alone would miss a substitution.

The company export can now contain `CO-9 → North Works`. The separate recruiter export can hold `R-3 → CO-9 · tentative`. There is no evidence connecting R-3 to JOB-2. Keeping those tables separate prevents that inference.

Related checks include [missing directory keys](directory-identity.md) and [verifying several candidates for one row](candidate-provenance.md).

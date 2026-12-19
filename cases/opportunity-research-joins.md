# Recruiting research · Linking vacancies to potential hiring contacts

<a name="matching-job-openings-to-company-research"></a>

<a name="job-market-research"></a>

<a name="keeping-opportunity-and-company-research-aligned"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I joined job postings to company research so an executive could review potential hiring contacts beside each opening. A single unsuccessful lookup could shift every subsequent contact to the wrong vacancy if I combined the files by position. I checked the output against the original sequence of posting URLs.

In a saved run of **100 postings**, all 100 URLs stayed aligned. The output included candidate names on 95 rows and profile links on 76. These were leads for further research. A name alone could not establish who owned the hiring decision.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Keeping unmatched postings · illustrative example

Only the second posting has a research match. An inner join would make the first one disappear.

| Before | After | Company key |
|---|---|---|
| JOB-1 | JOB-1 | Unresolved |
| JOB-2 | JOB-2 | CO-9 |

For this example I would give each posting an input position, restore that order after the join and check for JOB-1 followed by JOB-2. A row count alone would miss a substitution.

In separate work I organized recruiting firms and recruiters into linked tables. One firm export held 118 rows and a recruiter export held 1,651. Neither count indicates who was handling any particular vacancy.

In the illustration the company export can contain `CO-9 → North Works`. The separate recruiter export can hold `R-3 → CO-9 · tentative`. There is no evidence connecting R-3 to JOB-2. Keeping those tables separate prevents that inference.

Related checks include [missing directory keys](directory-identity.md) and [verifying several candidates for one row](candidate-provenance.md).

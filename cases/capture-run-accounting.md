# Making screenshot batches auditable

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a screenshot workflow and the reporting around it. For each request I needed to distinguish a timeout, a later successful response and a file that actually made it to storage.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

A report shows three successful captures. Are all requested pages covered? Repeated attempts make a count of output files unreliable.

| Request | Attempt 1 | Attempt 2 |
|---|---|---|
| A | Saved | — |
| B | Timeout | Saved |
| C | Timeout | Timeout |
| D | Saved | — |

**Run 06** has four requests, six attempts, two retries and three saved pages. Three attempts timed out, yet only C remains unresolved.

I would retain the individual attempt rows with timestamps and file references, then queue only C. A separate visual check would still be needed to detect a page that saved successfully but rendered blank.

# Making screenshot batches auditable

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I designed the capture workflow and its run reports together.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A report shows three successful captures. Are all requested pages covered? Repeated attempts make a count of output files unreliable.

| Request | Attempt 1 | Attempt 2 |
|---|---|---|
| A | Saved | — |
| B | Timeout | Saved |
| C | Timeout | Timeout |
| D | Saved | — |

**Run 06** has four requests, six attempts, two retries and three saved pages. Three attempts timed out, yet only C remains unresolved.

I would retain the individual attempt rows with timestamps and file references, then queue only C. A separate visual check would still be needed to detect a page that saved successfully but rendered blank.

<a name="verification"></a>

## My contribution

A person deciding what to retry needs to know which requests timed out and which produced a file. I built capture automation and checked the notebook’s timeout handling against the available CSV status and occurrence fields. The fictional report illustrates the accounting without exposing a captured page.

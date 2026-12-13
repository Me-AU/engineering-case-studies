# Making screenshot batches auditable

[Case library](../README.md)  /  Engineering note  ·  Fictional example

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

I worked on capture automation and run reports. The notebook includes timeout handling and the CSV formats record status or occurrence. This invented run explains how to interpret them without exposing captured pages.

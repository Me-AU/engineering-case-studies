# Capture operations

<a name="making-screenshot-batches-auditable"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a screenshot pipeline and a run report that traced each requested page through timeouts, retries and saved files. The report gave the next run a list of unresolved requests.

A file count alone could hide a missing page if a retry saved the same page twice. Checking whether the image is usable takes a separate review.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Counting completed pages · illustrative example

A report shows three successful captures. Are all requested pages covered? Repeated attempts make a count of output files unreliable.

| Request | Attempt 1 | Attempt 2 |
|---|---|---|
| A | Saved | — |
| B | Timeout | Saved |
| C | Timeout | Timeout |
| D | Saved | — |

**Run 06** has four requests, six attempts, two retries and three saved pages. Three attempts timed out, yet only C remains unresolved.

I would retain the individual attempt rows with timestamps and file references, then queue only C. A separate visual check would still be needed to detect a page that saved successfully but rendered blank.

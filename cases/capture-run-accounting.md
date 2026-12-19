# Reconciling screenshot requests with saved captures after retries

<a name="screenshot-collection-and-retry-accounting"></a>

<a name="capture-operations"></a>

<a name="making-screenshot-batches-auditable"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a screenshot pipeline and a report that showed which pages still needed a capture. The job log alone could send a successful page back into the queue if its first attempt had timed out.

I matched each URL to all its attempts and the files in the archive. A saved capture from a later attempt took the page out of the next batch.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## Counting completed pages · illustrative example

In this run, three attempts time out. How many pages still need another attempt?

| Request | Attempt 1 | Attempt 2 |
|---|---|---|
| A | Saved | — |
| B | Timeout | Saved |
| C | Timeout | Timeout |
| D | Saved | — |

**Run 06** has four requests, six attempts, two retries and three saved pages. Three attempts timed out, yet only C remains unresolved.

I would retain the individual attempt rows with timestamps and file references, then queue only C. A separate visual check would still be needed to detect a page that saved successfully but rendered blank.

**Next batch** · Request C only. In a [publication date audit](publication-date-audit.md) I applied the same check to pages still missing a date after a second lookup.

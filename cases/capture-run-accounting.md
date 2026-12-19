# Screenshot collection and retry accounting

<a name="capture-operations"></a>

<a name="making-screenshot-batches-auditable"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a screenshot collection pipeline that tracked a job through to the saved file. A timeout on the first attempt told me little about whether the page was still missing after retries.

My report matched each URL to its attempts and archived files. If a later attempt succeeded, I could leave that URL out of the next batch even though its earlier failure still appeared in the log.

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

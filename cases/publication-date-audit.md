# Auditing search result dates across 332 content records

<a name="publication-date-reconciliation"></a>

<a name="reconciling-dates-across-two-collection-passes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I compiled **332 rows** of page titles, URLs and dates for a client’s content audit. The dates came from search results. Establishing when a publisher first released a page would require separate evidence.

I kept a separate file of undated URLs for review. After a second lookup, I matched each recovered date back to the original URL before clearing the exception.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In this fictional example, the fallback recovers May 6 for page `/b`. The retry key ends in a space, so an exact comparison still leaves that page on the exception list.

| First pass | Fallback key | Final date and source |
|---|---|---|
| /a · May 2 | — | May 2 · page |
| /b · missing | `"/b "` | May 6 · retry |
| /c · missing | — | Unresolved |

Strip only surrounding whitespace before comparing complete keys. The exception set starts as `{/b, /c}`. Removing the trimmed retry key leaves `{/c}`. All three inputs survive as two dated records and one exception.

I would flag an unexpected retry key separately. It cannot resolve a failure that never occurred.

<a name="my-contribution"></a>

On the original job I reconciled the unresolved keys with the final exception list. That accounted for every input. Search engines can display a date that differs from the date in the article’s own metadata. Verifying original publication would require checking the article itself.

**Remaining queue in the example** · One unique page, `/c`. The [screenshot collection report](capture-run-accounting.md) uses the same approach to distinguish timed-out attempts from missing files.

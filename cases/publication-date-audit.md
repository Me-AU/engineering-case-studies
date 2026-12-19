# Publication date reconciliation

<a name="reconciling-dates-across-two-collection-passes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For a client auditing published content, I compiled **332 rows** of titles, URLs and dates visible in search results. Each date recorded what the search engine showed. Establishing when a publisher first released a page would require separate evidence.

I kept undated URLs in an exception file for the reviewer. After a second lookup I checked each recovered date against the original URL before clearing the exception.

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

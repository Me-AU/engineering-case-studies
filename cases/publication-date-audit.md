# Publication date reconciliation

<a name="reconciling-dates-across-two-collection-passes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Which pages still need a date after a second lookup? Counting successful requests gives the wrong answer when a page appears twice.

I paired page titles and URLs with displayed dates, retried unresolved pages and reconciled each fallback result to its original exception.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

A fallback pass recovered a date for a page that still appeared in the exception list. The retry key ended in a space. Here is a miniature reconciliation using paths on one fictional site.

| First pass | Fallback key | Final date and source |
|---|---|---|
| /a · May 2 | — | May 2 · page |
| /b · missing | `"/b "` | May 6 · retry |
| /c · missing | — | Unresolved |

Strip only surrounding whitespace before comparing complete keys. The exception set starts as `{/b, /c}`. Removing the trimmed retry key leaves `{/c}`. All three inputs survive as two dated records and one exception.

I would flag an unexpected retry key separately. It cannot resolve a failure that never occurred.

<a name="my-contribution"></a>

The unresolved keys matched the final exception list. That check accounts for every input, though a publisher could still have displayed an incorrect date.

# Reconciling dates across two collection passes

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I organized the audit around a record of every URL that still needed a date.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A fallback pass recovered a date for a page that still appeared in the exception list. The retry key ended in a space. Here is a miniature reconciliation using paths on one fictional site.

| First pass | Fallback key | Final date and source |
|---|---|---|
| /a · May 2 | — | May 2 · page |
| /b · missing | `"/b "` | May 6 · retry |
| /c · missing | — | Unresolved |

Strip only surrounding whitespace before comparing complete keys. The exception set starts as `{/b, /c}`. Removing the trimmed retry key leaves `{/c}`. All three inputs survive as two dated records and one exception.

I would flag an unexpected retry key separately. It cannot resolve a failure that never occurred.

<a name="verification"></a>

## My contribution

I paired page titles and URLs with displayed dates, then traced each successful retry back to its original exception. The outstanding keys matched the final exception list. That reconciliation checks the handling of records. It cannot establish whether each publisher displayed the right date.

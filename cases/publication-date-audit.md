# Publication date reconciliation

<a name="reconciling-dates-across-two-collection-passes"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Which pages still need a date after a second lookup? Counting successful requests gives the wrong answer when a page appears twice.

I paired titles and URLs with the publication dates displayed on each page. Then I ran a second lookup on the exceptions and checked each result against the original list.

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

On the original job I reconciled the unresolved keys with the final exception list. That accounted for every input. It could still leave a date that the publisher displayed incorrectly.

**Remaining queue in the example** · One unique page, `/c`. The [screenshot collection report](capture-run-accounting.md) uses the same approach to distinguish timed-out attempts from missing files.

# Combining event feeds with different date conventions

<a name="multi-source-event-aggregation"></a>

<a name="normalizing-event-listings-from-multiple-sources"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a Python dispatcher that sent each publisher’s event feed to a dedicated parser. The parsers produced a common set of fields and preserved the date exactly as the publisher wrote it.

That original text matters when a listing says `09/05/25`. Depending on the publisher’s convention, the same show could land on the calendar in May or September. I could revisit the source date without downloading the listing again.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Two calendar feeds · illustrative example

Should two performances join the same calendar entry? Both sources say “Evening set,” but only one gives an unambiguous start time.

- **Hall A** sends `2025-05-09 18:00 +0500`. Subtract five hours to get 13:00 UTC on May 9.
- **Hall B** sends `09/05/25`. Either May 9 or September 5 fits. Its time zone and hour are also missing.

## One format for both feeds

```json
[
  {"source":"A","title":"Evening set","raw":"2025-05-09 18:00 +0500",
   "start_utc":"2025-05-09T13:00:00Z","status":"ready"},
  {"source":"B","title":"Evening set","raw":"09/05/25",
   "start_utc":null,"status":"review"}
]
```

In the example, I would keep B out of the timed calendar until the publisher supplied a locale and time.

<a name="my-contribution"></a>

The review queue shown here is a proposed extension to the original parsers.

For another example of preserving uncertain dates, see [how I handled missing dates in a content audit](publication-date-audit.md).

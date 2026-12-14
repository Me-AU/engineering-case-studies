# Multi-source event aggregation

<a name="normalizing-event-listings-from-multiple-sources"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a dispatcher that sent each event publisher’s feed to a dedicated parser. The parsers wrote to a common format and kept the source text alongside the normalized timestamp.

That original text mattered when dates such as 09/05/25 appeared without a clear locale. We could revisit a questionable date without fetching the event again.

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

Keep B in storage and out of the timed calendar. Saving the raw value makes it possible to reprocess the record when the source supplies a locale and time.

<a name="my-contribution"></a>

The stored source value lets a second pass revisit an ambiguous date without collecting the event again. The review queue above is an example of how I would handle incomplete source information.

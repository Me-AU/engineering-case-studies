# Normalizing event listings from multiple sources

[Case library](../README.md)  /  Engineering note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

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

<a name="verification"></a>

## My contribution

I worked on the collection workflow connecting source-specific fetchers, date normalization and storage. The example shows how I would handle ambiguity. The exact review rule is illustrative.

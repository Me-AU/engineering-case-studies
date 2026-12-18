# Multi-source event aggregation

<a name="normalizing-event-listings-from-multiple-sources"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A ticketing site lists a show on 09/05/25. A calendar lists the same title on May 9. Before combining them, an event aggregator has to account for the possibility that the first publisher means September 5.

I built a Python dispatcher that routed each feed to a parser for that publisher. I kept the original date text alongside the normalized fields so I could investigate an ambiguous listing without fetching it again.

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

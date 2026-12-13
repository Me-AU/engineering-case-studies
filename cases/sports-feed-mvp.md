# Turning a sports feed concept into a buildable MVP

[Case library](../README.md)  /  Project note  ·  Fictional example

I turned a sports news concept into a plan for a working feed and coordinated two contributors.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Can two sources appear in one feed before building personalization? The collection module needs a small contract that survives a change in input format.

| Field | RSS item | JSON item |
|---|---|---|
| Source | Owls | Kites |
| Headline | Venue moved | Squad named |
| Time, May 5 UTC | 16:40 | 17:05 |
| Original path | /owls/42 | /kites/7 |

The JSON item appears first when sorted newest first. Both entries keep a route to the original. If a source supplies only a date, I would flag its time as unknown before merging the feeds.

**First prototype** · Collect, normalize and display headlines with source links. A spoken digest and personalized ordering can wait until the feed can be checked by hand.

<a name="verification"></a>

## My contribution

I planned the backend and the collection of updates from different sources, then documented which features the first feed needed and which could wait. The project reached planning and prototype handoff. The sample feed illustrates the proposed contract.

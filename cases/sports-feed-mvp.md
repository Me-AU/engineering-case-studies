# Sports news aggregation

<a name="turning-a-sports-feed-concept-into-a-buildable-mvp"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For a client’s sports news app, I planned the backend, coordinated two contributors and handed off the collection workflow. One decision shaped the first release I proposed. Fans should be able to follow news across teams and open the official source of any headline.

I proposed a shared record for every team channel. A headline and publication time would put the story on the timeline. The publisher and original link would let a reader check the announcement.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## A proposed feed contract · illustrative example

Here is how I would check the proposed format against one RSS item and one JSON item.

| Field | RSS item | JSON item |
|---|---|---|
| Source | Owls | Kites |
| Headline | Venue moved | Squad named |
| Time, May 5 UTC | 16:40 | 17:05 |
| Original path | /owls/42 | /kites/7 |

The JSON item appears first when sorted newest first. Both entries keep a route to the original. If a source supplies only a date, I would flag its time as unknown before merging the feeds.

For the first prototype I proposed a list of headlines ordered by time, each linked to its publisher. I left a spoken digest and personalized ordering for a later stage.

I faced a [similar question in a separate event aggregation project](event-normalization.md), where two publishers could give different dates for the same performance.

# Sports news aggregation · Backend planning and team handoff

<a name="sports-news-aggregation"></a>

<a name="turning-a-sports-feed-concept-into-a-buildable-mvp"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I planned the backend for a client’s sports news app, coordinated two contributors and handed off the collection workflow. For the first prototype, I proposed a chronological feed of official team announcements. I left personalized rankings and a spoken digest for a later release.

To bring different team channels into one feed, I proposed a common record. The headline and publication time would place the story on the timeline. The publisher and original link would let fans check the source.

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

I faced a [similar question in a separate event aggregation project](event-normalization.md), where two publishers could give different dates for the same performance.

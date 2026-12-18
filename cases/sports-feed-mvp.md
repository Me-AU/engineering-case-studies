# Sports news aggregation

<a name="turning-a-sports-feed-concept-into-a-buildable-mvp"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I planned the backend for a client’s sports news app, coordinated two contributors and handed off the collection workflow. The goal was to bring reports from official team channels into a single feed while keeping each story tied to its publisher.

I proposed a common format for each story. The publisher and original link let a reader verify the report. The headline and publication time let the app place it on the timeline.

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

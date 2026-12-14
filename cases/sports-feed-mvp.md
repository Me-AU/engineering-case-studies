# Sports news aggregation

<a name="turning-a-sports-feed-concept-into-a-buildable-mvp"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I coordinated two contributors and planned the backend for a sports news prototype. I handed off a collection workflow and proposed a common story format so that feeds from different publishers would fit on one timeline.

The first interface decision concerned four fields. Each story needed its publisher, headline, publication time and a route back to the source.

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

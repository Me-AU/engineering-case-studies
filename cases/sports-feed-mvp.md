# Sports news aggregation

<a name="turning-a-sports-feed-concept-into-a-buildable-mvp"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I coordinated two contributors and planned the backend for a sports news prototype. Before the team could combine stories from multiple publishers, we needed to agree on what each collector would pass to the feed.

My handoff covered the collection workflow and a proposed story format. The example below shows how an RSS item and a JSON item could share a timeline.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

## A proposed feed contract · illustrative example

Can two sources appear in one feed before building personalization? The collection module needs a small contract that survives a change in input format.

| Field | RSS item | JSON item |
|---|---|---|
| Source | Owls | Kites |
| Headline | Venue moved | Squad named |
| Time, May 5 UTC | 16:40 | 17:05 |
| Original path | /owls/42 | /kites/7 |

The JSON item appears first when sorted newest first. Both entries keep a route to the original. If a source supplies only a date, I would flag its time as unknown before merging the feeds.

**First prototype** · Collect, normalize and display headlines with source links. A spoken digest and personalized ordering can wait until the feed can be checked by hand.

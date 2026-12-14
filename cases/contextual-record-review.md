# Context in social research

<a name="preserving-source-context-for-moderation-and-review"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I designed a workflow for researchers studying group discussions. Each comment kept its parent post, date and group reference so a reviewer could reconstruct the exchange.

For example, two identical replies might refer to entirely different activities. The fictional forum below shows why I kept a separate record for each reply.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

**“I’m interested.”** Read alone, the comment gives no clue what its author wants. Both lines below use that exact invented text in the same fictional museum forum.

| Seen in UTC | Parent | Topic |
|---|---|---|
| May 8 · 10:05 | P-4 | Volunteer signup |
| May 8 · 10:09 | P-8 | Book club |

To review the second observation, open the museum forum’s P-8 announcement as captured at 10:09. The comment makes sense as a response to a reading group. Collapsing the records by text alone would lose one of those contexts.

The capture time records when the collector observed the comment. It says nothing about when the author posted it.

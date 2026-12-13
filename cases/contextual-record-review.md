# Preserving source context for moderation and review

[Case library](../README.md)  /  Project note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

**“I’m interested.”** Read alone, the comment gives no clue what its author wants. Both lines below use that exact invented text in the same fictional museum forum.

| Seen in UTC | Parent | Topic |
|---|---|---|
| May 8 · 10:05 | P-4 | Volunteer signup |
| May 8 · 10:09 | P-8 | Book club |

To review the second observation, open the museum forum’s P-8 announcement as captured at 10:09. The comment makes sense as a response to a reading group. Collapsing the records by text alone would lose one of those contexts.

The capture time records when the collector observed the comment. It says nothing about when the author posted it.

<a name="verification"></a>

## My contribution

I worked on a research export that kept comments with the parent post, group reference and observation date. I checked that those fields survived export. The example stops at contextual review.

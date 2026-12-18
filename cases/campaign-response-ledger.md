# Tracking replies to conference invitations

<a name="outreach-operations"></a>

<a name="separating-research-sends-and-conference-replies"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For a conference outreach project, I researched target organizations, deduplicated contact records and tracked replies so the client could follow up. A reply could tell us that an organization was interested while leaving open which invitation prompted it.

Some replies in the reports lacked a clear link to a single invitation. Crediting both campaigns for the same response would inflate their results.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In this invented ledger I use a send ID to follow one reply back to its invitation.

| Research IDs | Campaign | Send IDs | Replies |
|---|---|---|---|
| 01–04 | Alpha | A1–A4 | — |
| 05–10 | Beta | B1–B6 | B3 |
| 11–12 | — | — | — |

Trace record 07 from the shortlist to B3 and then to its reply. It remains one researched organization, even though three events describe it. Record 11 never moved past research.

The example has 12 researched organizations, 10 contacted and one reply attached to Beta’s six sends.

<a name="my-contribution"></a>

Now suppose a second reply identifies an organization but carries no send ID, and that organization received two invitations. I would keep the reply in an unresolved list until I had a way to match it. The same distinction matters when [verifying a candidate](candidate-provenance.md).

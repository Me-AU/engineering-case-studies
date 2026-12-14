# Outreach operations

<a name="separating-research-sends-and-conference-replies"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

Two invitations can reach the same organization. An organization-level response flag doesn’t tell the team which invitation prompted a reply.

I worked across conference outreach from organization research and deduplication to preparing contact records and reviewing responses.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

A reply belongs to a particular send. Counting it against the whole research list would erase which invitation prompted it.

| Research IDs | Campaign | Send IDs | Replies |
|---|---|---|---|
| 01–04 | Alpha | A1–A4 | — |
| 05–10 | Beta | B1–B6 | B3 |
| 11–12 | — | — | — |

Trace record 07 from the shortlist to B3 and then to its reply. It remains one researched organization, even though three events describe it. Record 11 never moved past research.

The example has 12 researched organizations, 10 contacted and one reply attached to Beta’s six sends.

<a name="my-contribution"></a>

Some links in the original reports were unresolved. These invented IDs show the evidence I would want before assigning a response to a particular invitation.

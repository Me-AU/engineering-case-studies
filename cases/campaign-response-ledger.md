# Separating research, sends and conference replies

[Case library](../README.md)  /  Project note  ·  Fictional example

I designed the research and tracking workflow for a conference outreach effort, from selecting and deduplicating organizations to enriching records and reviewing responses.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A reply belongs to a particular send. Counting it against the whole research list would erase which invitation prompted it.

| Research IDs | Campaign | Send IDs | Replies |
|---|---|---|---|
| 01–04 | Alpha | A1–A4 | — |
| 05–10 | Beta | B1–B6 | B3 |
| 11–12 | — | — | — |

Trace record 07 from the shortlist to B3 and then to its reply. It remains one researched organization, even though three events describe it. Record 11 never moved past research.

The example has 12 researched organizations, 10 contacted and one reply attached to Beta’s six sends.

<a name="verification"></a>

## My contribution

To interpret a reply, I wanted to know which invitation prompted it. The historical reports leave some links unresolved, so I used fictional IDs here to show how a reviewer could follow the full path.

# How I trace an AI answer back to case records

<a name="evidence-retrieval-and-answer-review"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

My team and I built an AI platform for investigators working across case records. I worked across the system, from planning a search and following links between records to checking the final answer sentence by sentence. The hardest decision was what to keep when only part of an answer held up.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

**In this fictional example, Kestrel 17 left 14 minutes late. What caused the delay?** The departure log establishes the timing. Two linked reports disagree on the reason. I would keep the time in the answer and show the disagreement beside it.

<a name="my-contribution"></a>

## From question to checked answer

Consider two questions about our fictional departure records. “How many departures were delayed?” calls for a count. “Why was this one late?” calls for an explanation. I worked on the planner, retrieval traces and the review that decides what reaches the reader. Here’s how I’d trace the second question through the design using fictional records.

| Stage | Decision | What the reviewer sees |
|---|---|---|
| Define scope | Restrict the search to the records available in this case. | A record about another departure cannot supply the reason. |
| Choose a path | Use structured data for times, follow record links for related reports and search text for explanations. | A departure time and two separate accounts of its cause. |
| Draft | Split the timing and the explanation into separate statements. | Each statement has its own source. |
| Review | Check that each cited passage supports the statement attached to it. | The timing stands. The reports disagree about the cause. |
| Respond | Retain the supported portion and say what remains unresolved. | “Kestrel 17 left 14 minutes late. The reports disagree about why.” |

One change I made was to limit the reviewer to statements that actually appeared in the draft. Otherwise a review could introduce a new assertion while trying to correct an old one.

## What I tested

In a local run of the team system, **38 response composition tests passed**, including missing references, rejected claims and partial answers. Those tests used simulated reviews. They measure how the application handles the reviewer’s decision. Assessing the quality of live answers requires a separate evaluation.

I built the public viewer from scratch around four records and one fixed question. Its ten tests cover citation behavior. You can inspect every decision without a model or a connection to the original platform.

## Try the evidence trace

[Download the viewer](../demos/evidence-trace.html) and open it locally. Choose **Conflict** and select O06. The highlighted sentence attributes the delay to a crew change.

![Conflict view with both linked explanations](https://raw.githubusercontent.com/Me-AU/claim-evidence-tracer/main/example/conflict.png)

- **Unknown** · D77 mentions a signal inspection on another train. Matching words are insufficient.
- **Supported** · M42 links that explanation to this departure.
- **Withdrawn** · Removing M42 takes the cause out of the answer. The 14 minutes remain.
- **Conflict** · O06 and M42 disagree. The reader can inspect both excerpts.

[Inspect the saved trace](https://github.com/Me-AU/claim-evidence-tracer/blob/main/example/trace.json) or [run the Python project](https://github.com/Me-AU/claim-evidence-tracer). Each citation carries the source ID and exact character range.

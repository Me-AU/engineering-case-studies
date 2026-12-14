# Investigative AI and evidence review

<a name="how-i-trace-an-ai-answer-back-to-case-records"></a>

<a name="evidence-retrieval-and-answer-review"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

An investigator reading an AI answer needs to know which records support each statement. On the platform my team and I built, that meant tracing a claim through the search plan, the records it returned and the final review.

I co-designed the planner, connected structured queries, graph traversal and text search, and built the citation and review logic. One change let the reviewer reject an unsupported explanation while keeping a verified finding in the answer.

**[Review a case ↗](https://me-au.github.io/engineering-case-studies/evidence.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

**In this fictional example, Kestrel 17 left 14 minutes late. What caused the delay?** The departure log establishes the timing. Two linked reports disagree on the reason. I would keep the time in the answer and show the disagreement beside it.

<a name="my-contribution"></a>

## From question to checked answer

“How many departures were delayed?” calls for a count. “Why was this one late?” requires us to read the reports linked to a particular departure. I designed the review step around the individual claims that come back from those different paths.

~~~mermaid
flowchart TD
    A[Question and case scope] --> B[Plan the search]
    B --> C[Structured query]
    B --> D[Related records]
    B --> E[Text retrieval]
    C --> F[Evidence and source references]
    D --> F
    E --> F
    F --> G[Draft and check each claim]
    G --> H[Supported findings]
    G --> I[Open questions]
~~~

This is a conceptual map of the team system. The browser example illustrates the review step using a fixed question.

| Stage | Decision | What the reviewer sees |
|---|---|---|
| Define scope | Restrict the search to the records available in this case. | A record about another departure cannot supply the reason. |
| Choose a path | Use structured data for times, follow record links for related reports and search text for explanations. | A departure time and two separate accounts of its cause. |
| Draft | Split the timing and the explanation into separate statements. | Each statement has its own source. |
| Review | Check that each cited passage supports the statement attached to it. | The timing stands. The reports disagree about the cause. |
| Respond | Retain the supported portion and say what remains unresolved. | “Kestrel 17 left 14 minutes late. The reports disagree about why.” |

## A review bug worth fixing

A reviewer could introduce an assertion while trying to correct another one. I restricted its judgments to statements already present in the draft. I also changed how we handled a failed citation so an unsupported explanation could be withheld while the verified timing remained visible.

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

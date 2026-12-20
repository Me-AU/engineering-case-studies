# Investigative AI and evidence review

<a name="how-i-trace-an-ai-answer-back-to-case-records"></a>

<a name="evidence-retrieval-and-answer-review"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

An investigator can establish when an event happened long before the reports agree on why. At GeMorph, my team and I designed, built and tested a platform that lets investigators follow an AI answer back to the case records, compare conflicting accounts and keep the findings that hold up.

I co-designed the search planner and connected SQL, graph traversal and text retrieval. A result from one search can change the next question. Once the system locates an event, it can narrow the text search to reports linked to that event within the investigator’s case.

I also built the citation and review logic. A reviewer that could rewrite an answer sometimes introduced claims the search had never established. I restricted it to judging statements already in the draft.

### When “insufficient evidence” hides two different failures

During evaluation we saw a question pass through the system without a document search. In a separate test, the system found useful material but still failed to answer. The first problem called for inspecting the route the planner took. The second called for comparing the retrieved passages with the claims that survived into the answer.

[Walk through both failures with fictional records](https://me-au.github.io/engineering-case-studies/story-investigation.html#diagnosis). We evaluated these stages separately because a low answer score alone couldn’t tell us which part to revisit.

**[Review a case ↗](https://me-au.github.io/engineering-case-studies/evidence.html)** · Interactive example with fictional inputs · [Follow the investigation from question to answer](https://me-au.github.io/engineering-case-studies/story-investigation.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

**A fictional case** · Kestrel 17 left 14 minutes late. One report mentions a signal inspection and another cites a crew change. A search for “signal inspection” also finds a record about a different train.

<a name="my-contribution"></a>

[Follow the seven stages of an investigation](https://me-au.github.io/engineering-case-studies/story-investigation.html#workflow) from a question to a finding the records support.

[Inspect the system architecture](https://me-au.github.io/engineering-case-studies/story-investigation.html#architecture). The planner can send a new lead back through retrieval. The reviewer checks the claims that made it into the draft.

## From question to checked answer

“How many departures were delayed?” calls for a count. “Why was Kestrel 17 late?” requires a sequence of decisions. The planner can use the records returned by one step to choose what to examine next. Each piece of evidence keeps a reference to its source.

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

Here is how I would apply the team’s design to the fictional departure. The decisions below illustrate the process. The separate interactive viewer uses four fixed records.

| Step | What the search turns up | What I would do next |
|---|---|---|
| Look up Kestrel 17 | D17 gives a scheduled departure of 08:20 and an actual departure of 08:34. | Keep the 14-minute delay. Follow the links from this departure to find explanations. |
| Check the linked reports | M42 and O06 refer to this departure. D77 mentions a signal inspection on Kestrel 71. | Restrict the next search to M42 and O06. A keyword match on a different departure cannot explain this one. |
| Compare the passages | Maintenance cites a signal inspection. Operations cites a crew change. | Attribute each explanation to its source and leave the cause unresolved. |
| Review the answer | The timing depends on D17. Each explanation depends on a separate report. | If both reports disappear, retain the timing and withdraw the explanations. |

## A review bug worth fixing

Suppose the draft says, “Kestrel 17 left 14 minutes late because of a signal inspection.” A single verdict on that sentence would risk discarding the delay along with the disputed cause. I changed how the system handles a failed citation so the supported part can survive review.

For Kestrel 17, the distinction is between **what M42 reports** and **what caused the delay**. We can quote M42 accurately even when O06 gives a competing account. The investigator should see both excerpts alongside the timing.

## What I tested

In a local run of the team system, **38 response composition tests passed**, including missing references, rejected claims and partial answers. Those tests used simulated reviews. They measure how the application handles the reviewer’s decision. Assessing the quality of live answers requires a separate evaluation.

I built the public viewer from scratch around four records and one fixed question. Its ten tests cover citation behavior. You can inspect every decision without a model or a connection to the original platform.

The [separate public evaluation](https://github.com/Me-AU/claim-evidence-tracer/tree/main/evaluation) asks whether following explicit record links keeps an unrelated train out of the answer. Across all 16 subsets of four fictional records, reading every report gave **12 exact matches** and following links gave **16**. Eight subsets omitted the departure log, so correctly withholding the delay counted toward both totals.

Both methods matched only **3 of 8** additional challenges. The fixed parser missed paraphrases and the linked method depended on accurate links. These results describe the public viewer on invented records. They cannot establish the accuracy of the GeMorph platform or measure the change to its reviewer.

## Try the evidence trace

[Download the viewer](../demos/evidence-trace.html) and open it locally. Choose **Conflict** and select O06. The highlighted sentence attributes the delay to a crew change.

![Conflict view with both linked explanations](https://raw.githubusercontent.com/Me-AU/claim-evidence-tracer/main/example/conflict.png)

- **Unknown** · D77 mentions a signal inspection on another train. Matching words are insufficient.
- **Supported** · M42 links that explanation to this departure.
- **Withdrawn** · Removing M42 takes the cause out of the answer. The 14 minutes remain.
- **Conflict** · O06 and M42 disagree. The reader can inspect both excerpts.

[Inspect the saved trace](https://github.com/Me-AU/claim-evidence-tracer/blob/main/example/trace.json) or [run the Python project](https://github.com/Me-AU/claim-evidence-tracer). Each citation carries the source ID and exact character range.

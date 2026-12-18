# Investigative AI and evidence review

<a name="how-i-trace-an-ai-answer-back-to-case-records"></a>

<a name="evidence-retrieval-and-answer-review"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

An investigator can establish when an event happened and still have two credible accounts of why. At GeMorph, our team built an investigative AI platform that lets the investigator follow each claim back to the case records and compare the accounts side by side.

I co-designed the search planner and connected three ways of finding evidence within a case. SQL queries establish facts such as times and counts. Graph traversal follows the links between records. Text search finds the passages that explain what happened.

I also built the citation and review logic. When our AI reviewer introduced new claims while correcting an answer, I restricted it to evaluating statements already in the draft. That let us keep a supported timeline even when the explanation failed review.

**[Review a case ↗](https://me-au.github.io/engineering-case-studies/evidence.html)** · Interactive example with fictional inputs · [Follow the investigation from question to answer](https://me-au.github.io/engineering-case-studies/story-investigation.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

**A fictional case** · Kestrel 17 left 14 minutes late. One report mentions a signal inspection and another cites a crew change. A search for “signal inspection” also finds a record about a different train.

<a name="my-contribution"></a>

## From question to checked answer

I start with the scope of the question. “How many departures were delayed?” calls for a count over the case records. “Why was Kestrel 17 late?” needs a different plan. The structured query can establish the size of the delay. Following links from that departure identifies the relevant reports. The text of those reports supplies the explanations an investigator needs to compare.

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

The diagram shows the team system. Here is how I would apply it to the fictional departure.

| Stage | Decision | What the reviewer sees |
|---|---|---|
| Define scope | Restrict the search to the records available in this case. | A record about another departure cannot supply the reason. |
| Choose a path | Use structured data for times, follow record links for related reports and search text for explanations. | A departure time and two separate accounts of its cause. |
| Draft | Split the timing and the explanation into separate statements. | Each statement has its own source. |
| Review | Check that each cited passage supports the statement attached to it. | The timing stands. The reports disagree about the cause. |
| Respond | Retain the supported portion and say what remains unresolved. | “Kestrel 17 left 14 minutes late. The reports disagree about why.” |

## A review bug worth fixing

Our reviewer could introduce an explanation that had never been through the original search. I changed its role so that it can judge existing draft statements only. I also changed how the system handles a failed citation. When the evidence supports a time but leaves the cause unresolved, the investigator still sees the time and the competing accounts.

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

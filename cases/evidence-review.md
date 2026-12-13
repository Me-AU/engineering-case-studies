# Evidence retrieval and answer review

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

I co-designed our team’s AI system from search planning and retrieval through to the review of individual claims.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

**Kestrel 17 left 14 minutes late. What caused the delay?** The departure log establishes the timing. Two linked reports disagree on the reason. I would keep the time in the answer and show the disagreement beside it.

## Try the evidence trace

[Download the viewer](../demos/evidence-trace.html) and open it locally. Choose **Conflict** and select O06. The highlighted sentence attributes the delay to a crew change.

![Conflict view with both linked explanations](https://raw.githubusercontent.com/Me-AU/claim-evidence-tracer/main/example/conflict.png)

- **Unknown** · D77 mentions a signal inspection on another train. Matching words are insufficient.
- **Supported** · M42 links that explanation to this departure.
- **Withdrawn** · Removing M42 takes the cause out of the answer. The 14 minutes remain.
- **Conflict** · O06 and M42 disagree. The reader can inspect both excerpts.

[Inspect the saved trace](https://github.com/Me-AU/claim-evidence-tracer/blob/main/example/trace.json) or [run the Python project](https://github.com/Me-AU/claim-evidence-tracer). Each citation carries the source ID and exact character range.

<a name="verification"></a>

## My contribution

I built retrieval traces and refined how the system reviews individual claims when a citation is missing or wrong. We exercised partial answers with simulated reviews. I built this public tracer separately. Its ten deterministic tests check citation behavior, leaving real-world answer accuracy an open question.

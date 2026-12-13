# Evidence retrieval and answer review

[Case library](../README.md)  /  Code walkthrough  ·  Fictional example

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

I helped design how a team evidence system moves from a question to a checked answer. I worked on retrieval traces, missing citations and review of individual statements. Offline checks of the original response workflow covered incorrect references and partial answers using simulated reviews.

I built the public tracer separately. Its ten tests cover deterministic rules and citation handling. Neither exercise measures live answer accuracy.

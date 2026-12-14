# GeMorph’s research application

<a name="from-a-gemorph-submission-to-a-report"></a>

<a name="a-research-workflow-from-intake-to-report"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

A user submits a research request, closes the app and returns before the report is ready. How does the app find the same job without submitting it twice?

As technical co-founder of [GeMorph](https://github.com/Me-AU/GeMorph), I worked with two teammates on the research and built the submission and reporting flow across Flutter and FastAPI.

**[Step through the app ↗](https://me-au.github.io/engineering-case-studies/app.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

The receipt carries the request ID. Until the report exists, the app uses that ID to check progress.

![Recreated receipt, processing view and report for the same request](https://raw.githubusercontent.com/Me-AU/GeMorph/main/assets/app-walkthrough.png)

[Save the GeMorph walkthrough](https://github.com/Me-AU/GeMorph/blob/main/walkthrough.html) and open it locally.

1. **Submit** · Start the walkthrough. The receipt identifies request DEMO-104.
2. **Check status** · The first check shows processing. Check again on the same request to see completion.
3. **Fetch** · View report R-104. Vertex 5 moved the most in the [nine-point comparison](mesh-diagnostics.md).

Keeping the receipt and report distinct lets a client display progress without treating an accepted request as a finished result.

<a name="my-contribution"></a>

## When a user returns

A user who reopens a pending request needs a status check. Resubmitting the original input could create a second job. I separated polling from report retrieval and made the HTTP client replaceable so the Flutter tests could supply responses without a running backend. On the FastAPI side I changed request processing and wrote tests for submission and retrieval.

The walkthrough uses a simulated service and a synthetic grid. [Read about the team’s research](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md) for the work behind the app.

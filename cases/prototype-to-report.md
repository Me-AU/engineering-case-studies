# GeMorph research reports in Flutter and FastAPI

<a name="gemorphs-research-application"></a>

<a name="from-a-gemorph-submission-to-a-report"></a>

<a name="a-research-workflow-from-intake-to-report"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For [GeMorph](https://github.com/Me-AU/GeMorph), I designed the reporting workflow around a user who closes the app while a request is still processing. On return, the app checks the existing request ID. Once the report is ready, the user opens it without submitting the same job again.

I co-designed the university research with two teammates and built the Flutter client and FastAPI reporting workflow. Today I’m GeMorph’s technical co-founder.

**[Step through the app ↗](https://me-au.github.io/engineering-case-studies/app.html)** · Interactive example with fictional inputs · [Explore the research behind the prototype](https://me-au.github.io/engineering-case-studies/story-geomorph.html)

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In the recreated screens, follow **DEMO-104** from the receipt to the status view. That identifier lets Flutter ask the API about an existing job even before a report is available.

![Recreated receipt, processing view and report for the same request](https://raw.githubusercontent.com/Me-AU/GeMorph/main/assets/app-walkthrough.png)

[Save the GeMorph walkthrough](https://github.com/Me-AU/GeMorph/blob/main/walkthrough.html) and open it locally.

1. **Submit** · The service accepts the request and the app displays its receipt.
2. **Check status** · The first check on DEMO-104 shows processing. Check the same ID again to see completion.
3. **Fetch** · Open report R-104 for DEMO-104. Vertex 5 moved the most in the [nine-point comparison](mesh-diagnostics.md).

<a name="my-contribution"></a>

## When a user returns

A user who reopens a pending request needs a status check. Resubmitting the original input could create a second job. I separated polling from report retrieval and made the HTTP client replaceable so the Flutter tests could supply responses without a running backend. On the FastAPI side I changed request processing and wrote tests for submission and retrieval.

The walkthrough uses a simulated service and a synthetic grid. [Read about the team’s research](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md) for the work behind the app.

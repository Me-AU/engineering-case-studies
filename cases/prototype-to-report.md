# GeMorph research reports in Flutter and FastAPI

<a name="gemorphs-research-application"></a>

<a name="from-a-gemorph-submission-to-a-report"></a>

<a name="a-research-workflow-from-intake-to-report"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built the Flutter app and FastAPI reporting workflow for our [GeMorph research prototype](https://github.com/Me-AU/GeMorph). Users could submit a request, close the app while the analysis ran and come back to retrieve the finished report.

A persistent request ID connects the submission, status checks and report. It lets the app ask about a pending job without submitting the same material twice.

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

I separated three operations that can fail independently. The service can accept a request and later fail to process it. Processing can finish and the report can still be unavailable for download.

| User action | What I checked in the original test code |
|---|---|
| Submit a request | The Flutter service reads the ID from an acceptance response and rejects an unexpected response. |
| Check the status | The client stops polling when processing succeeds or reports a failure. |
| Open the result | The API tests cover retrieving a report and requesting one that does not exist. |

I made the Flutter HTTP client replaceable so the tests could supply those responses without a live service. On the FastAPI side I changed request processing and wrote submission and retrieval tests. The receipt lets a user check an existing job. It does not guarantee that the server will detect duplicate submissions.

The walkthrough uses a simulated service and a synthetic grid. [Read about the team’s research](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md) for the work behind the app.

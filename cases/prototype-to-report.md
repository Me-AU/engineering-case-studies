# A research workflow from intake to report

[Case library](../README.md)  /  Recreated application  ·  Fictional example

As technical co-founder of [GeMorph](https://github.com/Me-AU/GeMorph), I co-designed our research prototype and built the application with my two teammates.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

**A receipt is enough to leave the app.** The user can return with the same request ID and find out whether a report exists, without submitting the job twice.

![Recreated receipt, processing view and report for the same request](https://raw.githubusercontent.com/Me-AU/GeMorph/main/assets/app-walkthrough.png)

[Save the GeMorph walkthrough](https://github.com/Me-AU/GeMorph/blob/main/walkthrough.html) and open it locally.

1. **Submit** · Start the walkthrough. The receipt identifies request DEMO-104.
2. **Check status** · The first check shows processing. Check again on the same request to see completion.
3. **Fetch** · View report R-104. Vertex 5 moved the most in the [nine-point comparison](mesh-diagnostics.md).

Keeping the receipt and report distinct lets a client display progress without treating an accepted request as a finished result.

<a name="verification"></a>

## My contribution

Our team needed a way for someone to leave the app and come back to the same request. I carried that decision through the Flutter status and report screens, FastAPI processing and tests for submission and retrieval. I recreated the walkthrough with simulated processing and an invented grid.

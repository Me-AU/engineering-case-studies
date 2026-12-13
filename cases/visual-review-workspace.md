# Making visual draft decisions traceable

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

I designed the flow of our team’s visual review prototype from the initial session through the final report.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A report says “use variant B.” Which version? The title spans both columns only after a second review.

[Download the draft history](../demos/draft-history.html) and open the saved file in your browser.

![Report R-04 selects B-2 and preserves the path from P-04 through B-1.](../assets/draft-history.png)

1. **P-04** asks for a three-card exhibition poster. A-1 stacks the cards.
2. **B-1** puts them in two columns. The reviewer chooses that branch and requests a full-width title.
3. **B-2** keeps B-1 as its parent. The venue and time now sit together under the title.
4. **R-04** selects B-2. Revisit A-1 and return to Report. Viewing an older draft should leave the selected revision unchanged.

<a name="verification"></a>

## My contribution

We needed a reviewer to see why one revision had survived while still being able to revisit alternatives. My work connected the React and TanStack session views with draft history and report selection. This recreation uses fixed layouts and scripted state, with no live generation or stored session.

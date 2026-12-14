# Making visual draft decisions traceable

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I worked with my team on a visual design tool where a reviewer could try two directions, revise one and come back to the other. I designed the session flow and connected the React and TanStack views to draft history and report selection. The report had to preserve the exact revision the reviewer chose.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

A report says “use variant B.” Which version? The title spans both columns only after a second review.

[Download the draft history](../demos/draft-history.html) and open the saved file in your browser.

![Report R-04 selects B-2 and preserves the path from P-04 through B-1.](../assets/draft-history.png)

1. **P-04** asks for a three-card exhibition poster. A-1 stacks the cards.
2. **B-1** puts them in two columns. The reviewer chooses that branch and requests a full-width title.
3. **B-2** keeps B-1 as its parent. The venue and time now sit together under the title.
4. **R-04** selects B-2. Revisit A-1 and return to Report. Viewing an older draft should leave the selected revision unchanged.

<a name="my-contribution"></a>

## Reopening a report

In this recreation the report points to a revision ID. Changing the selection in the history panel leaves that reference alone. The offline file uses scripted layouts and keeps the session in memory.

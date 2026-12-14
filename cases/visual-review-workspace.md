# Creative AI and design review

<a name="making-visual-draft-decisions-traceable"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In this recreated design review, the team approves draft B-2. Reopen an older version and the final report still points to B-2. A later edit to branch B should leave that approval intact too.

I built the review views for a creative AI prototype in React and TanStack. I connected the design session, revision history and final report so a designer could trace each decision back to the exact draft.

**[Open the revision history ↗](https://me-au.github.io/engineering-case-studies/drafts.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In this recreated session the reviewer asks for a full-width title on the second pass. Only one version includes that change.

[Download the draft history](../demos/draft-history.html) and open the saved file in your browser.

![Report R-04 selects B-2 and preserves the path from P-04 through B-1.](../assets/draft-history.png)

1. **P-04** asks for a three-card exhibition poster. A-1 stacks the cards.
2. **B-1** puts them in two columns. The reviewer chooses that branch and requests a full-width title.
3. **B-2** keeps B-1 as its parent. The venue and time now sit together under the title.
4. **R-04** selects B-2. Revisit A-1 and return to Report. Viewing an older draft should leave the selected revision unchanged.

<a name="my-contribution"></a>

## Reopening a report

In this recreation the report points to a revision ID. Changing the selection in the history panel leaves that reference alone. The offline file uses scripted layouts and keeps the session in memory.

# Creative AI and design review

<a name="making-visual-draft-decisions-traceable"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a React and TanStack review interface for a creative AI prototype. Designers could revisit earlier drafts while the final report continued to point to the exact revision the team approved. Each design session had its own revision history.

In the recreated workflow, the team approves B-2. A reviewer can reopen an earlier draft and still find B-2 in the report. Even if the designer keeps working on branch B, the approval belongs to that specific revision.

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

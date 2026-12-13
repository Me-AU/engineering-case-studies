# Email triage and scheduling

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

I designed an inbox workflow that sorts messages, drafts replies and proposes meeting times for human review.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

**At 09:31 the 09:30 option should disappear.** The calendar can be completely empty at that time and the suggested start is still in the past.

[Download the three-message inbox](../demos/inbox.html) and open the saved file in your browser.

![The meeting request has one expired option and one conflict. The other messages produce a draft and a label.](../assets/inbox.png)

Switch between 09:30 and 09:31. The 10:00–11:00 appointment blocks a 10:00 start in both views. The available 11:30 option survives. A request for approval stays in drafts and a progress update receives a label.

The original scheduling helper passed two isolated checks but could offer an elapsed time just after the half hour. The walkthrough illustrates the desired behavior. The defect remains open in the original helper.

<a name="verification"></a>

## My contribution

An update can take a label, a request for approval needs a draft, and a meeting suggestion needs a fresh calendar check. I connected those decisions to message and attachment handling. My three-message replay illustrates the intended rule for the unresolved scheduling defect without connecting to a mailbox or calendar.

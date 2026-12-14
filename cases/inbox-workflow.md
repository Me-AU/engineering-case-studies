# AI assistance for executive email

<a name="a-gmail-assistant-for-triage-drafts-and-scheduling"></a>

<a name="email-triage-and-scheduling"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

An assistant can file a routine update on its own. A request to approve an attached document needs a person. A meeting invitation needs a calendar check before anyone drafts a reply.

I built a Python assistant that reads Gmail messages and attachments, interprets the request and routes it to a label, a draft or a Calendar lookup. The person using it keeps control of outgoing mail.

**[Try the assistant ↗](https://me-au.github.io/engineering-case-studies/inbox.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## How a message becomes an action

The model sees cleaned message text, decoded headers and any text extracted from attachments. I translated its proposed actions into calls to Gmail and Calendar. I kept approval in the draft stage because a request to approve a document is easy to confuse with permission to approve it.

| Inbox item | What the assistant prepares | What needs a person |
|---|---|---|
| Routine progress update | File it under the relevant label. | Read it when convenient. |
| Request to approve a document | Prepare a reply using the message and attachment context. | Check the document and decide whether to approve it. |
| Meeting request | Compare candidate times with the current clock and calendar. | Choose a time and review the reply. |

A free/busy lookup can tell me whether a meeting overlaps another event. It cannot tell me whether the start time has already passed. I would test both conditions again before offering the slot. The replay shows that correction with invented messages.

## Replaying the scheduling bug

**At 09:31 the 09:30 option should disappear.** The calendar can be completely empty at that time and the suggested start is still in the past.

[Download the three-message inbox](../demos/inbox.html) and open the saved file in your browser.

![The meeting request has one expired option and one conflict. The other messages produce a draft and a label.](../assets/inbox.png)

Switch between 09:30 and 09:31. The 10:00–11:00 appointment blocks a 10:00 start in both views. The available 11:30 option survives. A request for approval stays in drafts and a progress update receives a label.

The original helper passed two isolated checks but still offered an elapsed time just after the half hour. The defect remains open in the original helper.

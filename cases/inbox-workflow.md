# Executive inbox automation with Gmail, Calendar and human approval

<a name="executive-email-automation-with-gmail-and-calendar"></a>

<a name="ai-assistance-for-executive-email"></a>

<a name="a-gmail-assistant-for-triage-drafts-and-scheduling"></a>

<a name="email-triage-and-scheduling"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a Python assistant for an executive who wanted to delegate inbox triage and keep control of approvals. It reads Gmail threads and attachments, files routine updates, checks Google Calendar and prepares replies in the original thread.

One draft addressed the executive herself. After her feedback, I revised how the assistant handled messages she had sent and adjusted reply length and formatting. When someone requests approval, the executive reviews the draft and decides what to send.

The project notes record a manual review of **100 recent emails**. They give the sample size without an acceptance rate. The [scheduling replay](#replaying-the-scheduling-bug) illustrates the intended behavior for a defect that remains open in the original helper.

**[Try the assistant ↗](https://me-au.github.io/engineering-case-studies/inbox.html)** · Interactive example with fictional inputs

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

<a name="my-contribution"></a>

## How a message becomes an action

I decoded the headers, cleaned the message body and included text extracted from attachments in the context available to the model. My Python code translated its proposed actions into Gmail and Calendar calls.

| Inbox item | What the assistant prepares | What needs a person |
|---|---|---|
| Routine progress update | File it under the relevant label. | Read it when convenient. |
| Request to approve a document | Prepare a reply using the message and attachment context. | Check the document and decide whether to approve it. |
| Meeting request | Check calendar availability. The replay also excludes elapsed times. | Choose a time and review the reply. |

### A revised agenda arrives

Imagine the sender attaches a new agenda and asks, “Can we publish the revised agenda?” The assistant can use the attachment to understand what the sender wants approved. The sender’s request tells us nothing about the executive’s decision.

In the fictional inbox I used this draft.

> I’ll check the revisions before confirming.

The executive can compare the attachment with the request, edit the draft and send it, or leave it untouched.

## Replaying the scheduling bug

**The original helper passed two isolated checks and still offered a start time that had elapsed.** A free/busy lookup answers only half the scheduling question. I also need to compare each proposed start with the clock at the moment I offer it.

[Download the three-message inbox](../demos/inbox.html) and open the saved file in your browser.

![The meeting request has one expired option and one conflict. The other messages produce a draft and a label.](../assets/inbox.png)

Move the clock forward by one minute while keeping the calendar fixed. The fictional replay shows the intended behavior for a half-hour call.

| Proposed start | At 09:30 | At 09:31 | Reason |
|---|---|---|---|
| 09:30 | Available now | Exclude | The start has passed. |
| 10:00 | Busy | Busy | An appointment runs from 10:00 to 11:00. |
| 11:30 | Available | Available | The interval is free and still ahead. |

At 09:31 only the 11:30 suggestion should reach the draft. The scheduling defect remains open in the original helper. The replay uses fixed messages and a simulated clock.

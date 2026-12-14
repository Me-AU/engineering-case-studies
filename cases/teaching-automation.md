# Teaching Python with email APIs

<a name="teaching-python-through-an-automation-workflow"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In a Python automation lesson I asked a student to predict what an API client would save when an email arrived without a reference header.

We used one encoded message and changed one field at a time. The student could trace each change from the raw bytes to a Python dictionary without connecting a mailbox.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

**Exercise** · What should the program return when the subject is present and the reference header is missing?

```python
from base64 import b64decode
from email import message_from_bytes

payload = b"U3ViamVjdDogVGVhbSB1cGRhdGUKCg=="
message = message_from_bytes(b64decode(payload))
row = {"subject": message["Subject"], "ref": message.get("X-Ref")}
assert row == {"subject": "Team update", "ref": None}
print(row)
```

Run with Python 3.10 or later. The result is `{'subject': 'Team update', 'ref': None}`. Try adding a reference header to the decoded message and predict which assertion should change.

For a larger application of email decoding, see how my [executive inbox assistant](inbox-workflow.md) uses the message and its attachments to prepare a draft.

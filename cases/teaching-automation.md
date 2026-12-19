# Teaching Python through a client’s email workflow

<a name="teaching-python-with-email-apis"></a>

<a name="teaching-python-through-an-automation-workflow"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I adapted a client’s email automation workflow into Python lessons. In one exercise, the student decoded an API response, extracted message headers and stored the results in a dictionary.

We changed one header at a time and predicted the result before running the code. The offline exercise below uses a single message with a missing reference header.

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

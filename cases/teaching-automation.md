# Teaching Python with email APIs

<a name="teaching-python-through-an-automation-workflow"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I taught a Python automation session using a single encoded email. The student could inspect the API payload, decode the message and see what happened when a header was absent, all before connecting a mailbox.

I designed the exercise so the learner could change one field at a time and predict the resulting record.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a><a name="my-contribution"></a>

**Exercise** · Decode a message and preserve a missing reference without dropping the subject. The learner can practice the data transformation before connecting any account.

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

The learning objective is to distinguish decoding bytes, reading a header and handling a missing value.

# Teaching Python with email APIs

<a name="teaching-python-through-an-automation-workflow"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

The first exercise in my automation lesson was to read an email before connecting to a mailbox. That gave the student a way to inspect every transformation, from encoded bytes to a missing header.

I designed and taught the session, covering API responses, decoding and the decisions a program has to make when a field is absent.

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

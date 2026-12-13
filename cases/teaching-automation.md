# Teaching Python through an automation workflow

[Case library](../README.md)  /  Project note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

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

<a name="verification"></a>

## My contribution

I prepared and taught Python automation material using an inbox workflow to introduce programming and API concepts. This standalone exercise uses the standard library and a fabricated message. No mailbox or credentials are needed.

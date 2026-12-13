# Reconciling a directory by stable identifiers

[Case library](../README.md)  /  Offline walkthrough  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

## Run the example

Download [the directory script](../demos/directory-id-review.py). Run `python directory-id-review.py` using Python 3.10 or later. Look for **one identified group and one exception**.

| Observation | Input ID | Region |
|---|---|---|
| row-001 | REG-17 | North |
| row-002 | `" reg-17 "` | Central |
| row-003 | Empty | South |

Trimming and uppercasing joins the first two observations. Their regions still disagree. Both appear under REG-17 with `requires_region_review` set to true. South remains attached to the missing-key observation in the input and row-003 enters the exception list.

If both regions agree the flag clears. With no input, both output lists are empty. Grouping every blank key together would invent an identity.

<a name="verification"></a>

## My contribution

I worked on collecting and cleaning a professional directory. I checked how the exported registration field handled missing values. This independent example uses fabricated records and a case-insensitive ID rule.

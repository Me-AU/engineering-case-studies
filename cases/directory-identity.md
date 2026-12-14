# Directory data quality

<a name="reconciling-a-directory-by-stable-identifiers"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In a directory project I collected entries, standardized registration numbers and checked for collisions. The hardest records to join were the ones with no identifier at all.

If two people have blank registration numbers, a simple equality check can merge them. The example sends a missing key to review and keeps conflicting information visible.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Run the example

Download [the directory script](../demos/directory-id-review.py). Run `python directory-id-review.py` using Python 3.10 or later. Look for **one identified group and one exception**.

| Observation | Input ID | Region |
|---|---|---|
| row-001 | REG-17 | North |
| row-002 | `" reg-17 "` | Central |
| row-003 | Empty | South |

Trimming and uppercasing joins the first two observations. Their regions still disagree. Both appear under REG-17 with `requires_region_review` set to true. South remains attached to the missing-key observation in the input and row-003 enters the exception list.

If both regions agree the flag clears. With no input, both output lists are empty. Grouping every blank key together would invent an identity.

<a name="my-contribution"></a>

I checked the export for missing keys because merging two blank identifiers could turn unrelated observations into a single record. In this independent script I used fictional inputs and a case-insensitive rule to demonstrate which records can be grouped and which still need a person’s judgment.

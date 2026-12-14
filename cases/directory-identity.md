# Reconciling a directory by stable identifiers

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a directory workflow that gathered records, normalized registration IDs and checked the export for collisions. The obvious way to remove duplicates had a problem. Two records with missing IDs could quietly collapse into one.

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

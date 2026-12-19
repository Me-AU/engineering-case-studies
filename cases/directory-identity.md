# Counting distinct licenses in a mortgage officer directory

<a name="reconciling-mortgage-loan-officer-directories"></a>

<a name="directory-data-quality"></a>

<a name="reconciling-a-directory-by-stable-identifiers"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I compiled a mortgage loan officer directory for a lender, standardized the licensing IDs and reconciled **615 rows against 614 distinct populated IDs**.

One row had no ID. Counting it as another officer would assume the very fact the directory needed to establish. That row still needed an identity check.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

## Run the example

Download [the directory script](../demos/directory-id-review.py). Run `python directory-id-review.py` using Python 3.10 or later. Look for **one identified group and one exception**.

| Observation | Input ID | Region |
|---|---|---|
| row-001 | REG-17 | North |
| row-002 | `" reg-17 "` | Central |
| row-003 | Empty | South |

Trimming and uppercasing joins the first two observations. Their regions still disagree. Both appear under REG-17 with `requires_region_review` set to true. South remains attached to the missing-key observation in the input and row-003 enters the exception list.

If both regions agree the flag clears. With no input, both output lists are empty.

<a name="my-contribution"></a>

I wrote this standalone script with fictional records. Its case-insensitive rule assumes that capitalization has no meaning in the registration system.

Where a source offers multiple possible matches, I also keep [each verification reply attached to its own candidate](candidate-provenance.md).

# Candidate matching and batch verification

<a name="keeping-candidate-provenance-through-batch-verification"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

In my batch verification workflow, I had to account for searches returning several possible matches. I needed to know exactly which candidate a service had checked.

I cleaned the inputs and tracked the source and lookup key with each reply. A positive result belonged to the candidate with that key.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

In this invented batch, two directories each return a candidate for `ROW-8`.

| Source | Candidate | Mock reply |
|---|---|---|
| North index | DEMO-17 | Key exists |
| East index | DEMO-71 | No result |

I keep the source, candidate key and reply together. A positive response for 17 tells me that key exists. It tells me nothing about 71 or which record belongs to ROW-8.

## Related lookup decision

Suppose a paid lookup needs one candidate. I would defer it until a shared attribute breaks the tie. Discarding 71 on a timeout would quietly turn a service failure into an identity decision.

That lookup decision came from a separate engagement. The invented responses illustrate the choice. They provide no estimate of savings.

<a name="my-contribution"></a>

## Counting the batch

For the example above there is one input, two candidates, two replies and zero confirmed identity matches. I kept those counts separate through cleanup and batch processing. Four offline checks covered normalization and parsing. They leave identity accuracy unmeasured.

The opposite problem shows up in [directory matching](directory-identity.md). Two missing registration numbers look identical in a spreadsheet. I keep them out of the match groups so they do not turn into a shared identity.

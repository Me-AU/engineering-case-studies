# Candidate matching and batch verification

<a name="keeping-candidate-provenance-through-batch-verification"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I built a batch verification workflow that cleaned research inputs, collected candidate matches and tracked the source and lookup key behind each reply.

One input could produce several candidates. I attached the result to the specific candidate the verifier checked to avoid treating every other match as verified.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

Two directories return a candidate for the same input, `ROW-8`. If a verifier writes a single checkbox on that input, a successful lookup could accidentally endorse both candidates.

| Source | Candidate | Mock reply |
|---|---|---|
| North index | DEMO-17 | Key exists |
| East index | DEMO-71 | No result |

I keep the source, candidate key and reply together. A positive response for 17 tells me that key exists. It tells me nothing about 71 or which record belongs to ROW-8.

## Related lookup decision

Suppose a paid lookup needs one candidate. I would defer it until a shared attribute breaks the tie. Discarding 71 on a timeout would quietly turn a service failure into an identity decision.

The lookup decision comes from a separate engagement. These invented responses demonstrate the tradeoff. They cannot measure match accuracy or savings.

<a name="my-contribution"></a>

## Counting the batch

For the example above there is one input, two candidates, two replies and zero confirmed identity matches. I kept those counts separate through cleanup and batch processing. Four offline checks covered normalization and parsing. They leave identity accuracy unmeasured.

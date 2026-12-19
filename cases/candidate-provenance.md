# Property investor research and email verification

<a name="matching-investors-to-candidate-email-addresses"></a>

<a name="candidate-matching-and-batch-verification"></a>

<a name="keeping-candidate-provenance-through-batch-verification"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

For a lender researching property investors, I built a workflow that recorded where each suggested email address came from and how the verification service classified it. That gave a reviewer two separate checks. Could the address receive mail? What tied it to this investor?

One batch contained **3,878 research records**. Of those, 1,666 had a recommended address. The verifier marked 661 as OK, 321 as catch-all, 423 as invalid and 261 as unknown. Another 2,212 records had no recommendation. Even an OK result left the question of identity open.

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

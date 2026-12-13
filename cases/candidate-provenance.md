# Keeping candidate provenance through batch verification

[Case library](../README.md)  /  Engineering note  ·  Fictional example

I designed the path from cleaning candidate records to matching them and checking a batch of possible matches.

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

Two directories return a candidate for the same input, `ROW-8`. If a verifier writes a single checkbox on that input, a successful lookup could accidentally endorse both candidates.

| Source | Candidate | Mock reply |
|---|---|---|
| North index | DEMO-17 | Key exists |
| East index | DEMO-71 | No result |

I keep the source, candidate key and reply together. A positive response for 17 tells me that key exists. It tells me nothing about 71 or which record belongs to ROW-8.

## Related lookup decision

Suppose a paid lookup needs one candidate. I would defer it until a shared attribute breaks the tie. Discarding 71 on a timeout would quietly turn a service failure into an identity decision.

The lookup decision comes from a separate engagement. These invented responses demonstrate the tradeoff. They cannot measure match accuracy or savings.

<a name="verification"></a>

## My contribution

A key decision was how to keep a verifier’s answer attached to the candidate that prompted it, especially when one input produced several possibilities. Four offline checks passed on normalization and parsing. External identity verification falls outside those checks.

# Document retrieval for banking support

<a name="retrieving-support-documents-in-a-coursework-assistant"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

My university team built a document assistant for banking support. I worked across the upload interface, document chunking and the notebook that connected vector search to answer generation.

I wanted to see exactly which passage reached the model. The example fixes the search order by hand so you can inspect the handoff independently of retrieval quality.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

A student asks where to replace a card. To test the handoff between retrieval and generation, I can prescribe a result order and inspect exactly what the generator would receive.

**Document H** is split at paragraph breaks.

1. `H/0` “The desk opens at nine.”
2. `H/1` “Request a replacement card at the records desk.”
3. `H/2` “Bring a photograph.”

For a two-result query the mock index returns positions `[1, 2]` and distances `[0.08, 0.24]`. The expected passages are the replacement instruction followed by the photograph requirement. Each passage carries its chunk ID and distance. Sorting by document position or attaching the score to the wrong chunk would be easy to miss in a fluent final answer.

<a name="my-contribution"></a>

## Testing the handoff

I ran the chunking and retrieval helpers using invented text, stub embeddings and a fixed result order. That made it possible to catch a swapped passage or score independently of how well the embedding model ranked the documents.

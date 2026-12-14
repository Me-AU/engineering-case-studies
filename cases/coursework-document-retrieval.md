# Document retrieval for banking support

<a name="retrieving-support-documents-in-a-coursework-assistant"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

“Request a replacement card at the records desk.” For a banking support assistant, that sentence belongs in the model’s context when someone asks where to replace a card. I used a fictional document to follow the passage through retrieval.

My university team built a document assistant for banking support. I worked across the upload interface, document chunking and the notebook that connected vector search to answer generation.

<a name="what-the-design-enables"></a><a name="example-with-invented-inputs"></a><a name="architecture"></a><a name="verification"></a>

I fixed the search order by hand for this fictional example. A student asks where to replace a card. Which instructions reach the generator?

**Document H** is split at paragraph breaks.

1. `H/0` “The desk opens at nine.”
2. `H/1` “Request a replacement card at the records desk.”
3. `H/2` “Bring a photograph.”

For a two-result query the mock index returns positions `[1, 2]` and distances `[0.08, 0.24]`. H/1 should carry 0.08 and H/2 should carry 0.24. The generator sees the replacement instruction first, then the photograph requirement.

<a name="my-contribution"></a>

## Testing the handoff

I ran the chunking and retrieval helpers using invented text, stub embeddings and a fixed result order. That made it possible to catch a swapped passage or score independently of how well the embedding model ranked the documents.

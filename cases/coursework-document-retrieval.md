# A university prototype for answering questions from banking documents

<a name="document-retrieval-for-banking-support"></a>

<a name="retrieving-support-documents-in-a-coursework-assistant"></a>

[Engineering cases](../README.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

My university team built a banking assistant that searched uploaded documents before generating an answer. I worked on the Gradio upload interface, split documents into passages and connected vector retrieval to the generator in a notebook.

An error between retrieval and generation can silently change the answer. If passage IDs drift out of order, the search can rank the correct paragraph first and pass a different one to the model. I isolated that step with a fictional card replacement policy.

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

In [my later work on investigative AI](evidence-review.md), I also needed to check whether a retrieved passage supported the specific claim attached to it.

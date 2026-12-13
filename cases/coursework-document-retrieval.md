# Retrieving support documents in a coursework assistant

[Case library](../README.md)  /  Engineering note  ·  Fictional example

<a name="what-the-design-enables"></a>

<a name="example-with-invented-inputs"></a>

<a name="architecture"></a>

A student asks where to replace a card. To test the handoff between retrieval and generation, I can prescribe a result order and inspect exactly what the generator would receive.

**Document H** is split at paragraph breaks.

1. `H/0` “The desk opens at nine.”
2. `H/1` “Request a replacement card at the records desk.”
3. `H/2` “Bring a photograph.”

For a two-result query the mock index returns positions `[1, 2]` and distances `[0.08, 0.24]`. The expected passages are the replacement instruction followed by the photograph requirement. Each passage carries its chunk ID and distance. Sorting by document position or attaching the score to the wrong chunk would be easy to miss in a fluent final answer.

<a name="verification"></a>

## My contribution

I worked on preprocessing, vector retrieval, a retrieval and generation prototype and upload interface notes for the team coursework project. I ran the notebook’s chunking and retrieval helpers with fabricated text, stub embeddings and a mock index. A fixed ranking tests the handoff. It cannot measure how well a model retrieves or answers.

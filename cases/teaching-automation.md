# Teaching Python through an automation workflow

[All engineering case studies](../README.md)

A client who wants to understand an automation project needs exercises that connect basic language skills to the work they see.

## My contribution

I prepared and taught Python material as part of an automation engagement. The retained materials use an inbox workflow to explain programming and API concepts.

## Architecture

```mermaid
flowchart LR
    A["Invented input record"]
    B["Decode and parse"]
    C["Extract relevant fields"]
    D["Handle missing values"]
    E["Review structured result"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | An invented encoded message decodes to a note with a subject line but no optional reference ID. |
| Processing | Practice decoding, extract the subject and handle the missing field explicitly. Use a mock input with no mailbox access. |
| Expected output | One structured record with a subject and an empty optional reference field. |

## What the design enables

The exercise connects a small program to a real integration concern and shows what the learner can inspect at each stage.

## Verification

I inspected the saved study materials and assistant notebook structure. They establish the curriculum and example workflow. Instruction hours and assessed learner outcomes were outside the verification.

# Reconciling a directory by stable identifiers

[All engineering case studies](../README.md)

A directory export needs a reliable key for reconciling repeated observations and an exception path for records without one.

## My contribution

I worked on collecting and cleaning a professional directory. The reviewed output preserves the registration ID alongside source attributes.

## Architecture

```mermaid
flowchart LR
    A["Directory cards"]
    B["Structured observations"]
    C["Normalize identifiers"]
    D["Review unmatched rows"]
    E["Directory export"]
    A --> B --> C --> D --> E
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Three fictional entries are labeled `REG‑17`, `REG‑17`, and blank. The two identified rows have different region text. |
| Processing | Group the two identified observations under the same normalized key. Retain the conflict and put the blank key in a review queue. |
| Expected output | One identified group and one unresolved observation. The unresolved row stays out of the verified-identity count. |

## What the design enables

A reviewer can distinguish a consolidated identity from an extra row whose identity still needs checking.

## Verification

I inspected the cleaned export and checked the identifier column. Populated identifiers were distinct in that file, and one row had a blank identifier. This verifies the export structure and exception. The directory’s current accuracy and an exact before-and-after reduction remain unverified.

## Run the example

Download [the standalone Python script](../demos/directory-id-review.py) and run `python directory-id-review.py`. It uses three invented records. The output separates identified observations, conflicting region labels, and missing-key exceptions.

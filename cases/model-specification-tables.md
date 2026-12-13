# Turning product families into model-level specification tables

[All engineering case studies](../README.md)

A catalog page can represent a product family while the actual specifications apply to several different models. A useful export keeps the family’s source link and each model’s own attributes.

## My contribution

I worked on a catalog collection and cleanup project. The archive contains the collection notebook, a product listing table, a model detail table, grouped specification CSVs, and a final workbook.

## Architecture

```mermaid
flowchart LR
    A["Catalog listing rows"] --> B["Open family detail"]
    B --> C["Record each model and its source link"]
    C --> D["Expand the attributes present for that group"]
    D --> E["Export model-level tables"]
```

## Example with invented inputs

| Step | Example |
|---|---|
| Input | Fictional family P‑7 lists two models. Model A reports an operating range. Model B reports a warranty but gives no operating range. |
| Processing | Keep the P‑7 source link on both model rows and expand the attributes captured for each. |
| Expected output | Two distinct model rows. Model A has a range, model B has a warranty, and uncaptured attributes stay blank. |

## What the design enables

Reviewers can trace a model back to the listing that introduced it and inspect the attributes that exist for that model. A blank stays visible rather than becoming an implied product specification.

## Verification

I compared the archived listing links with the model detail links. Every saved model link appeared in the listing export, and some listing links had no recorded model details. The grouped CSVs preserve different sets of specification columns. These checks establish the saved export structure and coverage gaps. They do not establish current catalog coverage or validate each specification.

[Related electronics comparison case](comparison-records.md)

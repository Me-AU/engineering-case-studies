# Engineering case studies

**Syed Ahsan Ullah Tanweer** · AI and software engineering across research, products, and client work

These projects show how I build systems that can explain an answer, recover interrupted work, or make a result easier to inspect. Each case covers my role, the system design, an example with invented inputs, and what I could verify.

## Start here

- [Evidence retrieval and answer review](cases/evidence-review.md) — Trace a claim back to its source and handle gaps in the evidence.
- [Restartable batch data collection](cases/batch-recovery.md) — Resume a partially completed collection and inspect what got written.
- [A research workflow from intake to report](cases/prototype-to-report.md) — Make a multi-step research workflow usable through an app and API.
- [Locating errors in a mesh fit](cases/mesh-diagnostics.md) — Find where a mesh fit differs and reproduce the check on a small example.

## Product workflows

| Case | What it shows |
|---|---|
| [Email triage and scheduling](cases/inbox-workflow.md) | Turn an inbox into reviewable drafts, labels and candidate meeting slots. |
| [Making visual draft decisions traceable](cases/visual-review-workspace.md) | Trace a visual decision from draft variants to a final report. |
| [Coursework document retrieval](cases/coursework-document-retrieval.md) | Check the sources a support assistant retrieves before generating a reply. |
| [Turning a sports feed concept into a buildable MVP](cases/sports-feed-mvp.md) | Define a narrow feed contract and document which features belong to a later phase. |
| [Teaching Python through an automation workflow](cases/teaching-automation.md) | Teach Python through a bounded, fictional automation exercise. |

## Data pipelines and reliability

| Case | What it shows |
|---|---|
| [Scheduled collection with replay protection](cases/scheduled-collection.md) | Recover missed work and suppress repeats. |
| [Keeping candidate provenance through batch verification](cases/candidate-provenance.md) | Keep source evidence attached to each verification result. |
| [Parcel changes and repeatable delivery](cases/parcel-change.md) | Produce field-level changes and exercise delivery retry behavior. |
| [Capturing size-level stock across storefronts](cases/size-level-inventory.md) | Capture availability for each size in a product snapshot. |
| [Cleaning and reconciling transaction histories](cases/marketplace-histories.md) | Reconcile dated transaction records and retry outcomes. |
| [Normalizing event listings from multiple sources](cases/event-normalization.md) | Resolve varied input formats and flag ambiguous dates. |
| [Harmonizing records across historical extracts](cases/early-data-preparation.md) | Reconcile duplicate records from historical extracts. |
| [Publication-date audit](cases/publication-date-audit.md) | Reconcile a first pass, a broader retry, and an exception list by URL. |
| [Electronics comparison records](cases/comparison-records.md) | Preserve price, shipping, condition, and warranty as distinct fields. |
| [Incremental exports during a source outage](cases/recurring-record-exports.md) | Replay three batches and download the changes while one source is unavailable. |
| [Reconciling a directory by stable identifiers](cases/directory-identity.md) | Reconcile stable IDs and surface conflicts and missing keys. |
| [Generating comparable reports from regional listings](cases/regional-listing-reports.md) | Produce comparable regional workbooks while preserving overlap. |
| [Keeping opportunity and company research aligned](cases/opportunity-research-joins.md) | Validate record order before and after research enrichment. |
| [Preserving source context for moderation and review](cases/contextual-record-review.md) | Preserve a comment’s original context and collection date. |
| [Separating research, sends and conference replies](cases/campaign-response-ledger.md) | Separate research coverage, sends and replies. |
| [Making screenshot batches auditable](cases/capture-run-accounting.md) | Use a per-run report to distinguish recorded successes from failures. |
| [Model-level specification tables](cases/model-specification-tables.md) | Keep family provenance, distinct models, and sparse attributes visible. |

## Vision and annotation

| Case | What it shows |
|---|---|
| [Turning image detections into reviewable regions](cases/image-region-extraction.md) | Inspect how predicted regions overlap before reviewing detections. |
| [Building and checking pixel-level annotation masks](cases/segmentation-labels.md) | Open the exact class mask and compare it with the review overlay. |
| [Action-segmentation batching](cases/action-segmentation-batching.md) | Follow two clips through padding, target masks and a CPU training step. |
| [Python 3 renderer compatibility](cases/renderer-python3.md) | Trace the Python 3 batch-loop change in a face-reconstruction fork. |
| [Aerial annotation overlap](cases/aerial-annotation-overlap.md) | Review candidate pairs in the overlap between invented image tiles. |
| [Geometry surface preparation](cases/geometry-surface-preparation.md) | Follow mesh regions and UV coordinates through material assignment. |
| [Building a reference mesh](cases/mesh-reference-geometry.md) | Reproduce a shape average, including a check for mismatched topology. |

## Time series and simulation

| Case | What it shows |
|---|---|
| [Explaining a multi-timeframe market screen](cases/market-research-dashboard.md) | Trace a screening decision back to underlying bars and time windows. |
| [Preparing industrial telemetry for analysis](cases/industrial-telemetry.md) | Identify timing defects before analyzing sensor data. |
| [Separating operating baselines from forecasts](cases/industrial-signal-modeling.md) | Compare observation timestamps with both baseline and forecast outputs. |
| [Tracing vehicle arrivals through a parking simulation](cases/parking-flow-simulation.md) | Track how a capacity limit creates a queue. |

[GitHub profile](https://github.com/Me-AU) · [Complete public project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

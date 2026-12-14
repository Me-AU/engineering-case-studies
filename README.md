# Engineering case studies

**Syed Ahsan Ullah Tanweer** · [Profile](https://github.com/Me-AU) · [Run the code](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md) · [Project index](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md)

I build AI applications, research tools and data pipelines. These are 37 decisions I made while taking projects from an initial question through implementation and testing. Each case explains the original work and includes a small example you can inspect.

## Start here

- [Reviewing an AI answer](cases/evidence-review.md) — How we chose a search strategy and kept the parts of an answer the records still supported.
- [Collecting 4.2 million rows](cases/batch-recovery.md) — How I partitioned the work, tracked what reached disk and tested a different recovery strategy in SQLite.
- [GeMorph from submission to report](cases/prototype-to-report.md) — How our Flutter client and FastAPI service let a user return to a pending research request.

## Product workflows

- [Gmail triage, drafting and scheduling](cases/inbox-workflow.md) · Follow three messages through the assistant and reproduce a calendar edge case.
- [Which poster revision was approved?](cases/visual-review-workspace.md) · Follow a branch to its report.
- [The cost of a warranty](cases/comparison-records.md) · Compare two offers after delivery.
- [Stock by size](cases/size-level-inventory.md) · Read a storefront matrix with unknown values.
- [One family, two models](cases/model-specification-tables.md) · Keep sparse specifications attached to their source.
- [Sports feed prototype](cases/sports-feed-mvp.md) · Map two formats to a shared feed.
- [Teaching Python](cases/teaching-automation.md) · Decode an invented email and handle a missing field.

## Vision and annotation

- [Where a mesh moved](cases/mesh-diagnostics.md) · Find the worst vertex in an error map and CSV.
- [A reference shape](cases/mesh-reference-geometry.md) · Run a triangle average and test the face order.
- [Surface materials](cases/geometry-surface-preparation.md) · Trace two UV samples to colors.
- [Training on short clips](cases/action-segmentation-batching.md) · Inspect the padded batch and run the CPU check.
- [Which detection stays?](cases/image-region-extraction.md) · Toggle the intersection and union.
- [Pixel labels](cases/segmentation-labels.md) · Read the exact mask and overlay.
- [Overlapping aerial tiles](cases/aerial-annotation-overlap.md) · Translate local annotations to one grid.
- [Renderer compatibility](cases/renderer-python3.md) · Check Python iteration at three batch sizes.

## Data pipelines and reliability

- [A missed collection slot](cases/scheduled-collection.md) · Replay a scheduler timeline with SQLite.
- [What changed between snapshots?](cases/parcel-change.md) · Compare two parcel files and check the expected CSV.
- [A failed source](cases/recurring-record-exports.md) · Replay three days and download each incremental export.
- [Conflicting identifiers](cases/directory-identity.md) · Run the directory reconciliation script.
- [Music equipment sales research](cases/marketplace-histories.md) · Reconcile 111,415 screened links with 6,718 product histories.
- [Capture accounting](cases/capture-run-accounting.md) · Find the unresolved request after retries.
- [An ambiguous date](cases/event-normalization.md) · Convert two event inputs to one schema.
- [A second pass for missing dates](cases/publication-date-audit.md) · Reconcile fallback keys.
- [Merging historical extracts](cases/early-data-preparation.md) · Preserve both sides of a conflict.
- [One listing in two regions](cases/regional-listing-reports.md) · Reconcile seven observations with six IDs.

## Search and review

- [Coursework retrieval](cases/coursework-document-retrieval.md) · Trace mocked search results back to document chunks.
- [Candidate provenance](cases/candidate-provenance.md) · Decide when to defer a lookup.
- [Company research](cases/opportunity-research-joins.md) · Preserve posting order after a partial join.
- [Identical comments](cases/contextual-record-review.md) · Recover meaning from the parent posts.
- [Campaign tracking](cases/campaign-response-ledger.md) · Trace one reply to one invitation.

## Time series and simulation

- [Solar plant modeling](cases/industrial-signal-modeling.md) · Compare errors at the same observation time.
- [A missing quarter hour](cases/industrial-telemetry.md) · Count the windows lost after cleaning.
- [Market research dashboard](cases/market-research-dashboard.md) · Compare symbols and inspect signals that disagree.
- [Parking capacity](cases/parking-flow-simulation.md) · Calculate the wait at a two-space lot.

The case studies include anonymized totals from original work. The downloadable examples use invented data. To run an HTML example, choose **Download raw file** on GitHub and open the saved file in your browser.

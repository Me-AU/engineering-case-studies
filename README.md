# Engineering case studies

[Syed Ahsan Ullah Tanweer](https://github.com/Me-AU/) · [Interactive demos](https://me-au.github.io/engineering-case-studies/#demos) · [Source repositories](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md) · [Run the tests](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md)

## Start here

Five projects in depth, followed by 37 shorter case studies. Some cover different parts of the same system.

| Project | What you can explore |
|---|---|
| [GeMorph](https://me-au.github.io/engineering-case-studies/story-geomorph.html) | From the NUST prototype to a startup, with a [3D reconstruction check](cases/mesh-diagnostics.md) and a reporting app. |
| [Investigative AI](https://me-au.github.io/engineering-case-studies/story-investigation.html) | Follow a case through search and [statement review](cases/evidence-review.md). Remove a source and see what still holds. |
| [Solar performance](https://me-au.github.io/engineering-case-studies/story-solar.html) | See how I selected an [operating model](cases/industrial-signal-modeling.md) and compare simulated forecasts across a day. |
| [Commercial data systems](https://me-au.github.io/engineering-case-studies/story-data.html) | Reconcile two cohorts of research records and examine a [marketplace sales study](cases/marketplace-histories.md). |
| [Pricegram](https://me-au.github.io/engineering-case-studies/story-pricegram.html) | Follow retailer offers from collection to product search. Change the shipping cost to see where the ranking reverses. |

I’ve included anonymized counts from client work where I can share them. The interactive examples use fictional data.

[AI agents](#ai-agents-and-intelligent-systems) · [3D research](#machine-learning-research-and-3d-vision) · [Industrial AI](#industrial-ai-and-computer-vision) · [Data engineering](#data-engineering-and-intelligence) · [Products](#product-and-software-engineering) · [Market analytics](#financial-analytics-and-automation)

<a name="search-and-review"></a>

## AI agents and intelligent systems

In my investigation work, every claim needs a source. In an inbox, the question is which decisions a person should still make before a message goes out.

- [Investigative AI and evidence review](cases/evidence-review.md) · Keep the supported part of an answer when two documents disagree.
- [AI assistance for executive email](cases/inbox-workflow.md) · Route an attachment, a draft and a meeting request through Gmail and Calendar.
- [Creative AI and design review](cases/visual-review-workspace.md) · Keep the approved revision attached to its report as a design evolves.
- [Document retrieval for banking support](cases/coursework-document-retrieval.md) · Inspect the handoff to a banking assistant using a fixed search order.
- [Teaching Python with email APIs](cases/teaching-automation.md) · Decode an email and handle a missing header using the standard library.

<a name="research-and-geometric-learning"></a>

## Machine learning research and 3D vision

Our NUST research on genomic data and 3D facial shape led to work on geometric learning, reconstruction error and a reporting application.

- [GeMorph’s research application](cases/prototype-to-report.md) · Follow a request from the Flutter app through processing to the final report.
- [3D reconstruction error analysis](cases/mesh-diagnostics.md) · Find the error a single average conceals on a 3D surface.
- [Geometric correspondence](cases/mesh-reference-geometry.md) · Check face ordering before averaging two meshes.
- [3D appearance and texture mapping](cases/geometry-surface-preparation.md) · Test a material change without moving a vertex.
- [3D rendering compatibility](cases/renderer-python3.md) · Isolate a Python 3 issue in a legacy mesh renderer.

<a name="vision-and-annotation"></a>

## Industrial AI and computer vision

A missing sensor reading, an extra video frame or an overlapping detection can change the result a model gives an operator. These examples show how I checked the inputs.

- [Solar PV behavioral digital twin](cases/industrial-signal-modeling.md) · Estimate expected output from solar plant telemetry.
- [SCADA time-series engineering](cases/industrial-telemetry.md) · Find the training windows a missing quarter hour invalidates.
- [Industrial computer vision](cases/image-region-extraction.md) · Inspect competing regions before discarding an overlapping detection.
- [Temporal action segmentation](cases/action-segmentation-batching.md) · Exclude padded frames from a training batch.
- [Segmentation data delivery](cases/segmentation-labels.md) · Verify the numeric class behind each pixel in a room mask.
- [Aerial imagery annotation](cases/aerial-annotation-overlap.md) · Flag a possible duplicate in the strip shared by two aerial images.

<a name="data-pipelines-and-reliability"></a>

## Data engineering and intelligence

For a research team, a dataset needs to come with an account of what arrived, what changed and which sources still need a retry.

- [Multi-million-row data acquisition](cases/batch-recovery.md) · Resume a state-by-state collection that saved 4,210,184 rows.
- [Marketplace sales intelligence](cases/marketplace-histories.md) · See how reconciling retries recovered six qualifying links in a screen of 111,415.
- [Property data engineering](cases/parcel-change.md) · Find additions, removals and edits in two equal-length snapshots.
- [Incremental record delivery](cases/recurring-record-exports.md) · Preserve a county’s last successful export through an outage.
- [Candidate matching and batch verification](cases/candidate-provenance.md) · Keep each lookup result attached to the candidate it verified.
- [Retail inventory by size](cases/size-level-inventory.md) · Distinguish a sold-out size from one a shop never listed.
- [Product catalog engineering](cases/model-specification-tables.md) · Tell a missing listing apart from an omitted specification.
- [Directory data quality](cases/directory-identity.md) · Handle missing registration IDs before merging records.
- [Capture operations](cases/capture-run-accounting.md) · Distinguish failed requests from missing screenshots.
- [Multi-source event aggregation](cases/event-normalization.md) · Resolve a date whose month depends on the publisher’s locale.
- [Publication date reconciliation](cases/publication-date-audit.md) · Reconcile fallback matches with the original exception list.
- [Research dataset preparation](cases/early-data-preparation.md) · Preserve both source values when two snapshots disagree.
- [Regional business listings](cases/regional-listing-reports.md) · Count a listing once even if it appears in two regions.
- [Job market research](cases/opportunity-research-joins.md) · Enrich a vacancy without losing its place in the original export.
- [Context in social research](cases/contextual-record-review.md) · Interpret a comment in the context of the post it answers.
- [Outreach operations](cases/campaign-response-ledger.md) · Tie a reply to a particular invitation.

<a name="product-workflows"></a>

## Product and software engineering

For Pricegram, I had to decide which details a retailer had to provide before we could show a meaningful comparison to a shopper.

- [E-commerce price intelligence](cases/comparison-records.md) · Compare prices when shipping, condition and warranty terms differ.
- [Sports news aggregation](cases/sports-feed-mvp.md) · Bring two publishers into one feed with a shared story format.
- [Discrete-event simulation](cases/parking-flow-simulation.md) · Model the queue that a full car park conceals.

<a name="time-series-and-simulation"></a>

## Financial analytics and automation

A market researcher can look back across several timeframes. A collector restarting after an outage needs to know exactly where it left off.

- [Financial market analytics](cases/market-research-dashboard.md) · Inspect conflicting signals across timeframes.
- [Persistent monitoring and alerts](cases/scheduled-collection.md) · Catch up on missed runs without saving duplicate listings.

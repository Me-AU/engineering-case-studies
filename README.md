# Engineering case studies

[Syed Ahsan Ullah Tanweer](https://github.com/Me-AU/) · [Interactive demos](https://me-au.github.io/engineering-case-studies/) · [Source repositories](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md) · [Run the tests](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md)

## Start here

I’ve collected 37 decisions from my research, product teams and client work. Start with a [solar plant](cases/industrial-signal-modeling.md) and see how I used weather data to estimate expected output, or choose a field below. Client figures are anonymized. The interactive demos use simulated data.

[AI agents](#ai-agents-and-intelligent-systems) · [3D research](#machine-learning-research-and-3d-vision) · [Industrial AI](#industrial-ai-and-computer-vision) · [Data engineering](#data-engineering-and-intelligence) · [Products](#product-and-software-engineering) · [Market analytics](#financial-analytics-and-automation)

<a name="search-and-review"></a>

## AI agents and intelligent systems

Investigators need to check a claim. An executive needs to review a draft. In each system I had to decide what the software could do on its own and what required a person.

- [Investigative AI and evidence review](cases/evidence-review.md) · Keep the supported part of an answer when two documents disagree.
- [AI assistance for executive email](cases/inbox-workflow.md) · Route an attachment, a draft and a meeting request through Gmail and Calendar.
- [Creative AI and design review](cases/visual-review-workspace.md) · Keep the approved revision attached to its report as a design evolves.
- [Document retrieval for banking support](cases/coursework-document-retrieval.md) · Trace retrieved passages into a banking assistant’s answer.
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

Solar telemetry, industrial imagery and video each exposed a different way that data preparation can change a model’s behavior.

- [Solar PV behavioral digital twin](cases/industrial-signal-modeling.md) · Estimate expected output from solar plant telemetry.
- [SCADA time-series engineering](cases/industrial-telemetry.md) · Find the training windows a missing quarter hour invalidates.
- [Industrial computer vision](cases/image-region-extraction.md) · Inspect competing regions before discarding an overlapping detection.
- [Temporal action segmentation](cases/action-segmentation-batching.md) · Exclude padded frames from a training batch.
- [Segmentation data delivery](cases/segmentation-labels.md) · Verify the numeric class behind each pixel in a room mask.
- [Aerial imagery annotation](cases/aerial-annotation-overlap.md) · Match overlapping aerial tiles without double counting an object.

<a name="data-pipelines-and-reliability"></a>

## Data engineering and intelligence

I build acquisition pipelines that can pick up after an interruption and deliver datasets a researcher can reconcile with the original inputs.

- [Multi-million-row data acquisition](cases/batch-recovery.md) · Resume a state-by-state collection that saved 4,210,184 rows.
- [Marketplace sales intelligence](cases/marketplace-histories.md) · Screen 111,415 links and compare sales by units sold and dollar volume.
- [Property data engineering](cases/parcel-change.md) · Find additions, removals and edits in two equal-length snapshots.
- [Incremental record delivery](cases/recurring-record-exports.md) · Preserve a county’s last successful export through an outage.
- [Candidate matching and batch verification](cases/candidate-provenance.md) · Keep each lookup result attached to the candidate it verified.
- [Retail inventory by size](cases/size-level-inventory.md) · Distinguish a sold-out size from one a shop never listed.
- [Product catalog engineering](cases/model-specification-tables.md) · Tell a missing listing apart from an omitted specification.
- [Directory data quality](cases/directory-identity.md) · Handle missing registration IDs before merging records.
- [Capture operations](cases/capture-run-accounting.md) · Distinguish failed requests from missing screenshots.
- [Multi-source event aggregation](cases/event-normalization.md) · Keep an ambiguous date out of a published calendar.
- [Publication date reconciliation](cases/publication-date-audit.md) · Reconcile fallback matches with the original exception list.
- [Research dataset preparation](cases/early-data-preparation.md) · Preserve both source values when two snapshots disagree.
- [Regional business listings](cases/regional-listing-reports.md) · Count a listing once even if it appears in two regions.
- [Job market research](cases/opportunity-research-joins.md) · Enrich a vacancy without losing its place in the original export.
- [Context in social research](cases/contextual-record-review.md) · Interpret a comment in the context of the post it answers.
- [Outreach operations](cases/campaign-response-ledger.md) · Tie a reply to a particular invitation.

<a name="product-workflows"></a>

## Product and software engineering

Product decisions often reach into the data model. Pricegram’s checkout comparison is a good example.

- [E-commerce price intelligence](cases/comparison-records.md) · Compare prices when shipping, condition and warranty terms differ.
- [Sports news aggregation](cases/sports-feed-mvp.md) · Bring two publishers into one feed with a shared story format.
- [Discrete-event simulation](cases/parking-flow-simulation.md) · Model the queue that a full car park conceals.

<a name="time-series-and-simulation"></a>

## Financial analytics and automation

A market dashboard and a recurring opportunity monitor both depend on getting time right. One compares observation windows. The other must catch up after a missed run.

- [Financial market analytics](cases/market-research-dashboard.md) · Inspect conflicting signals across timeframes.
- [Persistent monitoring and alerts](cases/scheduled-collection.md) · Catch up on missed runs without saving duplicate listings.

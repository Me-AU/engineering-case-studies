# Engineering case studies

[Syed Ahsan Ullah Tanweer](https://github.com/Me-AU/) · [Interactive demos](https://me-au.github.io/engineering-case-studies/#demos) · [Source repositories](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md) · [Run the tests](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md)

## Start here

I’m Syed Ahsan Ullah Tanweer, technical co-founder of GeMorph. I co-led the computational research behind DNA-to-Face and built the workflow that returned a report. My team and I also built investigative AI. Both projects made us ask which parts of a result we could trace back to the input.

These 37 cases follow decisions I made across research, product development and client delivery. Start with the decision that matters to you, then inspect the code or try the example.

[Study the geometry](https://me-au.github.io/engineering-case-studies/story-geomorph.html#mesh-lab) · [Trace the investigation architecture](https://me-au.github.io/engineering-case-studies/story-investigation.html#architecture) · [Compare laptop offers](https://me-au.github.io/engineering-case-studies/story-pricegram.html#shortlist)

- **GeMorph research** · [Compare a reconstruction with a prediction](https://github.com/Me-AU/GeMorph/blob/main/RESEARCH.md). The difference matters when the only input available is genomic data.
- **Investigative AI** · [Follow the search](https://me-au.github.io/engineering-case-studies/story-investigation.html#search) from a misleading match to the reports tied to the right event. Then [withdraw the reports](https://me-au.github.io/engineering-case-studies/story-investigation.html#dispute) and check which claims survive.
- **Client work** · [Explore the deliverables](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md#client-work) or try an [executive inbox and futures watchlist](https://me-au.github.io/engineering-case-studies/#automation) with fictional inputs.
- **Software engineering** · [Inspect original code and run independent tests](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md).

| Project | What you can explore |
|---|---|
| [GeMorph](https://me-au.github.io/engineering-case-studies/story-geomorph.html) | From the NUST prototype to a startup, with a [3D reconstruction check](cases/mesh-diagnostics.md) and a reporting app. |
| [Investigative AI](https://me-au.github.io/engineering-case-studies/story-investigation.html) | Follow a case through search and [statement review](cases/evidence-review.md). Remove a source and see what still holds. |
| [Real estate and e-commerce](https://me-au.github.io/engineering-case-studies/story-data.html) | [Filter a fictional state file](https://me-au.github.io/engineering-case-studies/story-data.html#state-file) and examine a [marketplace sales study](cases/marketplace-histories.md). |
| [Solar performance](https://me-au.github.io/engineering-case-studies/story-solar.html) | See how I selected an [operating model](cases/industrial-signal-modeling.md) and compare simulated forecasts across a day. |
| [Pricegram](https://me-au.github.io/engineering-case-studies/story-pricegram.html) | Follow retailer offers from collection to product search. Change the shipping cost to see where the ranking reverses. |

I’ve included anonymized counts from client work where I can share them. The interactive examples use fictional data.

[3D research](#machine-learning-research-and-3d-vision) · [AI agents](#ai-agents-and-intelligent-systems) · [Industrial AI](#industrial-ai-and-computer-vision) · [Data engineering](#data-engineering-and-intelligence) · [Products](#product-and-software-engineering) · [Market analytics](#financial-analytics-and-automation)

<a name="research-and-geometric-learning"></a>

## Machine learning research and 3D vision

In my [controlled reconstruction experiment](https://github.com/Me-AU/mesh-fit-diagnostics/tree/main/experiment), a model that fit smooth shapes well lost most of a localized feature. The research and application notes trace the decisions behind mesh preparation, evaluation and reporting.

- [GeMorph’s research application](cases/prototype-to-report.md) · Follow a request from the Flutter app through processing to the final report.
- [3D reconstruction error analysis](cases/mesh-diagnostics.md) · Find the error a single average conceals on a 3D surface.
- [Geometric correspondence](cases/mesh-reference-geometry.md) · Check face ordering before averaging two meshes.
- [3D appearance and texture mapping](cases/geometry-surface-preparation.md) · Test a material change without moving a vertex.
- [3D rendering compatibility](cases/renderer-python3.md) · Isolate a Python 3 issue in a legacy mesh renderer.

<a name="search-and-review"></a>

## AI agents and intelligent systems

In an investigation, a report can support a claim about what someone said while leaving the cause of an event unresolved. In an inbox, an attachment gives the assistant context for a draft while the executive retains authority to approve it.

- [Investigative AI and evidence review](cases/evidence-review.md) · Keep the supported part of an answer when two documents disagree.
- [AI assistance for executive email](cases/inbox-workflow.md) · See which messages an assistant can file and which decisions an executive must approve.
- [Creative AI and design review](cases/visual-review-workspace.md) · Keep the approved revision attached to its report as a design evolves.
- [Document retrieval for banking support](cases/coursework-document-retrieval.md) · Inspect the handoff to a banking assistant using a fixed search order.
- [Teaching Python with email APIs](cases/teaching-automation.md) · Decode an email and handle a missing header using the standard library.

<a name="vision-and-annotation"></a>

## Industrial AI and computer vision

These projects cover solar PV performance, thermal inspection and video understanding. In each, the preparation of a training example affects what the model learns.

- [Solar PV behavioral digital twin](cases/industrial-signal-modeling.md) · Estimate expected output from solar plant telemetry.
- [SCADA time-series engineering](cases/industrial-telemetry.md) · Find the training windows a missing quarter hour invalidates.
- [Industrial thermal inspection](cases/image-region-extraction.md) · Follow two neighboring components from a synthetic thermal image to a mask and overlapping detections.
- [Temporal action segmentation](cases/action-segmentation-batching.md) · Exclude padded frames from a training batch.
- [Interior segmentation samples](cases/segmentation-labels.md) · Inspect hand-labeled masks and review overlays created for a proposal.
- [Drone imagery annotation](cases/aerial-annotation-overlap.md) · An internship annotation task and a proposed check for the same object in neighboring images.

<a name="data-pipelines-and-reliability"></a>

## Data engineering and intelligence

I built systems for acquiring research records, measuring product demand and tracking changes over time. The cases below show the data checks behind the reports.

- [Real estate data acquisition](cases/batch-recovery.md) · Filter property records by state across 4,210,184 saved rows in two cohorts.
- [Marketplace sales intelligence](cases/marketplace-histories.md) · Compare demand by units and revenue. Of 6,718 distinct effects pedal links, 3,225 showed a sale in 30 days.
- [Property data engineering](cases/parcel-change.md) · A public-feed demo returned 75 IDs and zero changes on repeat. A separate fixture shows edits and removals.
- [Incremental data delivery](cases/recurring-record-exports.md) · Simulate a county feed outage without losing the last complete export.
- [Investor research and email verification](cases/candidate-provenance.md) · Of 3,878 records, 1,666 had a candidate address. I kept each verification result tied to its source.
- [Retail inventory by size](cases/size-level-inventory.md) · Distinguish a sold-out size from one a shop never listed.
- [Product catalog engineering](cases/model-specification-tables.md) · Tell a missing listing apart from an omitted specification.
- [Mortgage lending directories](cases/directory-identity.md) · Reconcile 615 rows with 614 distinct populated license IDs and one unresolved record.
- [Automated screenshot collection](cases/capture-run-accounting.md) · Identify which pages still need a capture after a batch finishes.
- [Multi-source event aggregation](cases/event-normalization.md) · Flag an ambiguous date until the publisher’s locale is known.
- [Content audit across 332 dated rows](cases/publication-date-audit.md) · Reconcile search-result dates with unresolved URLs. Original publication dates need separate verification.
- [Data preparation for credit research](cases/early-data-preparation.md) · I prepared marketplace profile data for a team studying credit scoring for freelancers.
- [Businesses for sale by region](cases/regional-listing-reports.md) · Four reports covered 1,234 regional entries. Cross-region overlap limits any count of unique businesses.
- [Recruiting research](cases/opportunity-research-joins.md) · All 100 posting URLs kept their original order as candidate information was added.
- [Context in social research](cases/contextual-record-review.md) · Interpret a comment in the context of the post it answers.
- [Conference outreach](cases/campaign-response-ledger.md) · Trace replies to invitations and flag ambiguous matches for review.

<a name="product-workflows"></a>

## Product and software engineering

At Pricegram, our team brought offers from five stores into one product search. Other projects here cover service design, simulation and collaborative software.

- [E-commerce price intelligence](cases/comparison-records.md) · Compare prices when shipping, condition and warranty terms differ.
- [Sports news aggregation](cases/sports-feed-mvp.md) · A prototype plan for bringing different team channels into one feed.
- [Discrete-event simulation](cases/parking-flow-simulation.md) · Model the queue that a full car park conceals.

<a name="time-series-and-simulation"></a>

## Financial analytics and automation

The financial dashboard gives researchers a watchlist they can export. The opportunity monitor handles recurring work and recovery after an interruption.

- [Futures analytics and chart research](cases/market-research-dashboard.md) · The archive held 7,177 observations across nine symbols. Try a fictional watchlist and read about the separate chart detector.
- [Persistent monitoring and alerts](cases/scheduled-collection.md) · [Recover due jobs and saved listings together in SQLite](https://github.com/Me-AU/persistent-job-scheduler).

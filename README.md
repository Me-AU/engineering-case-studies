# Engineering case studies

I’m [Syed Ahsan Ullah Tanweer](https://github.com/Me-AU/), technical co-founder of GeMorph. These 37 cases cover research, product engineering and client work. The interactive examples use fictional inputs.

## Start here

**[Investigative AI](https://me-au.github.io/engineering-case-studies/story-investigation.html#search)** · Trace a keyword match to the wrong event, then follow the right record to two different accounts.

**[Computational genomics and 3D vision](https://me-au.github.io/engineering-case-studies/story-geomorph.html)** · See how I measured the detail a model lost when it reconstructed a known surface, and what that leaves unanswered about DNA.

**[Client work](https://github.com/Me-AU/Me-AU/blob/main/PROJECTS.md#client-work)** · Compare state-level property research, marketplace demand, futures analytics and executive automation.

**[Industrial ML](https://me-au.github.io/engineering-case-studies/story-solar.html)** · Estimate healthy solar output or [review overlapping detections](https://me-au.github.io/engineering-case-studies/regions.html) on a thermal image.

**[Product search](https://me-au.github.io/engineering-case-studies/story-pricegram.html)** · Follow a laptop model number from a seller’s catalog to a shopping shortlist.

[Run the code](https://github.com/Me-AU/Me-AU/blob/main/WORK-SAMPLES.md) · [Try 12 demos](https://me-au.github.io/engineering-case-studies/#demos)

[AI agents](#ai-agents-and-intelligent-systems) · [3D research](#machine-learning-research-and-3d-vision) · [Industrial AI](#industrial-ai-and-computer-vision) · [Data engineering](#data-engineering-and-intelligence) · [Products](#product-and-software-engineering) · [Market analytics](#financial-analytics-and-automation)

<a name="search-and-review"></a>

## AI agents and intelligent systems

In an investigation, a report can support a claim about what someone said while leaving the cause of an event unresolved. In an inbox, an attachment gives the assistant context for a draft while the executive retains authority to approve it.

- [Investigative AI and evidence review](cases/evidence-review.md) · Keep the supported part of an answer when two documents disagree.
- [AI assistance for executive email](cases/inbox-workflow.md) · See which messages an assistant can file and which decisions an executive must approve.
- [Creative AI and design review](cases/visual-review-workspace.md) · Keep the approved revision attached to its report as a design evolves.
- [Document retrieval for banking support](cases/coursework-document-retrieval.md) · Inspect the handoff to a banking assistant using a fixed search order.
- [Teaching Python with email APIs](cases/teaching-automation.md) · Decode an email and handle a missing header using the standard library.

<a name="research-and-geometric-learning"></a>

## Machine learning research and 3D vision

In my [controlled reconstruction experiment](https://github.com/Me-AU/mesh-fit-diagnostics/tree/main/experiment), a model that fit smooth shapes well lost most of a localized feature. The research and application notes trace the decisions behind mesh preparation, evaluation and reporting.

- [GeMorph’s research application](cases/prototype-to-report.md) · Follow a request from the Flutter app through processing to the final report.
- [3D reconstruction error analysis](cases/mesh-diagnostics.md) · Find the error a single average conceals on a 3D surface.
- [Geometric correspondence](cases/mesh-reference-geometry.md) · Check face ordering before averaging two meshes.
- [3D appearance and texture mapping](cases/geometry-surface-preparation.md) · Test a material change without moving a vertex.
- [3D rendering compatibility](cases/renderer-python3.md) · Isolate a Python 3 issue in a legacy mesh renderer.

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
- [Sports news aggregation](cases/sports-feed-mvp.md) · Backend planning, coordination of two contributors and a handoff for collecting stories from team channels.
- [Discrete-event simulation](cases/parking-flow-simulation.md) · Model the queue that a full car park conceals.

<a name="time-series-and-simulation"></a>

## Financial analytics and automation

A futures contract can rise over one hour and fall over the day. My Interactive Brokers dashboard kept both moves visible in the exported watchlist.

- [Futures analytics and chart research](cases/market-research-dashboard.md) · The archive held 7,177 observations across nine symbols. Try a fictional watchlist and read about the separate chart detector.
- [Persistent monitoring and alerts](cases/scheduled-collection.md) · [Recover due jobs and saved listings together in SQLite](https://github.com/Me-AU/persistent-job-scheduler).

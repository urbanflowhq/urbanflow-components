---
"@urbanflow/registry": minor
---

Graph, playback bar, brief blocks and report masters as registry items (each starts at meta 1.0.0).

- `graph`: `GraphNode` (node, input, compact, unresolved; selected and hover), `GraphStatus` (cached, will re-run, running, updated, failed, blocked), `GraphPort`, `GraphConnector` and `graphEdgeStyle(flow, state)` for custom @xyflow edges (supply, return, relationship, data). Replaces Flux workflow `InputNode` / `StepNode`, `ai-elements/workflow` and the `HvacDiagram` node styling.
- `playback-bar`: the Solar panel's time readout, Day and Time sliders, Play / Pause, Play through and Speed. Uses `slider` and `segmented-control`. Replaces Flux solar playback.
- `brief-blocks`: `EstimateBlock` (screening or simulated, basis, Metric figures, uncertainty) and `DecisionBlock` (question, default and alternatives, comment). Replaces Flux Brief `BlockView` blocks.
- `report`: `ReportRow`, `ReportFileTypeTile` (PDF / DOCX) and `ReportContentsItem`. Replaces the Flux report list rows and contents panel, and Platform report masters.

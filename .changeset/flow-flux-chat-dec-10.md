---
"@urbanflow/registry": minor
---

Flux chat masters as registry items (each starts at meta 1.0.0).

- `activity-row`: one quiet transcript line for something the person did in the UI; `state` running / done / offer / failed, optional action, link and dismiss. Replaces Flux `ActivityList`, `ActivityRow` and `LiveJob` rows.
- `checkpoint`: a finished simulation in the transcript, run id in DM Mono. Replaces Flux `Checkpoint` and `ai-elements/checkpoint`.
- `artifact-card`: a file the agent made, with a page, image, text or no-preview area and a secondary Open. Replaces Flux `ArtifactCard`.
- `output-console`: one dark console for chat scripts and Runs, with a status badge and Copy; follows the end while running. Replaces Flux `ScriptConsole` and `ai-elements/terminal`.

---
"@urbanflow/registry": minor
---

Six more Flow masters as registry items (each starts at meta 1.0.0).

- `card`: white container (radius-lg, stroke ring, shadow-sm). `padding="flush"` for tables; `interactive`, `selected` and `disabled`. Replaces legacy `Card`.
- `table`: `Table`, `TableHeader`, `TableBody`, `TableRow` (`interactive`, `selected`, `highlighted`, `total`), `TableHead` (`sort`, `onSort`, `align`), `TableCell` (`type="number"` for DM Mono, right-aligned) and `TableSelectCell`. Replaces `SelectTable` and `DataTable`.
- `empty-state`: icon, title, description and action; `size="panel" | "page"`. Replaces `EmptySelectionState`.
- `kbd` with `KbdGroup`: one key cap; `context="inverse"` for dark tooltips. Replaces `Kbd` / `KbdGroup`.
- `property-row`: label, help, Reset and the provenance line around a Text Field or Select. Replaces `PropertyField`, `PropertyFieldGroup`, `PropertyNumberField`, `PropertyTextField` and `PropertyEditorLabel`.
- `onboarding-step-card` (Urbanflow): header with Close, body slot, footer with step count, Back and Continue. Replaces `OverlayCard` + `StepBadge` and the onboarding cards built on them.

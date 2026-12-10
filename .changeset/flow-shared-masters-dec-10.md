---
"@urbanflow/registry": minor
---

Flow shared masters from the 10 Dec design-system sync. Seven new registry items, one updated.

New (each starts at meta 1.0.0):

- `chip`: `Chip` (static) and `ChipButton` (clickable, with hover and focus). `background="white" | "grey"`, `icon`, and `showLabel={false}` for icon-only chips (the label stays for screen readers and becomes the tooltip). Replaces Urbanflow `EntityChip` / `ArchetypeChip`, the air permeability preset buttons, and Flux `KindChip` / `Chip`.
- `agent-chip` (Urbanflow only): replaces `AgentChip` in plugin-ai. Pass the agent colour as `color`; the text ink is worked out for contrast, or set `ink`.
- `zone-eui-chip` (Urbanflow only): replaces `ZoneEuiChip` in plugin-energyflow. Pass the EUI scale colour as `color` and the band as `value`.
- `panel-section`: heading, subtitle, help and action above the grey inset card; `padding="flush"` for lists; `collapsible`. Replaces Urbanflow `BentoSection` / `PanelBento` and Flux `PanelSection`.
- `metric` with `MetricDelta`: `layout="stacked"` (`size` large / medium / small) or `"inline"`, unit, qualifier, subtext, info, delta and `loading`. Replaces legacy `Metric`, `BentoFigure`, `LoadStat` and Flux `Metric`.
- `slider` with `SliderField`: single or range, value flag while dragging (`formatValue`), label on top or left. Replaces legacy `Slider` and the Flux solar / sky sliders.
- `legend` with `LegendItem`: categorical, ramp or distribution, inline or floating. Replaces `ChartLegend`, `EuiLegend`, `DistributionLegend` and Flux `Legend`.
- `run-row`: queued, running, completed (selectable, optional results) and failed (Discard on hover). Replaces Urbanflow `RunCard` and Flux `RunList` rows.

Updated:

- `segmented-control`: new `size="compact"` (24px options, label/xsmall) for panels and toolbars. The default size now matches Figma: label/small, unselected options in secondary text, and a subtle track with no shadow. Re-add it.

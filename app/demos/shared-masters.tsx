"use client"

import * as React from "react"
import { BuildingIcon, FileIcon, HelpIcon, InfoIcon, TerminalIcon, ZoneIcon } from "@urbanflow/icons"

import { AgentChip } from "@/registry/ui/agent-chip"
import { AIContextChip, AIContextSelectionChip } from "@/registry/ui/ai-context-chip"
import { Chip, ChipButton } from "@/registry/ui/chip"
import { Legend, LegendItem } from "@/registry/ui/legend"
import { Metric, MetricDelta } from "@/registry/ui/metric"
import { PanelSection } from "@/registry/ui/panel-section"
import { RunRow } from "@/registry/ui/run-row"
import { SegmentedControl } from "@/registry/ui/segmented-control"
import { Slider, SliderField } from "@/registry/ui/slider"
import { Toggle } from "@/registry/ui/toggle"
import { ZoneEuiChip } from "@/registry/ui/zone-eui-chip"

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-xsmall text-texticons-secondary">{label}</span>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  )
}

const hours = (v: number) => `${String(v).padStart(2, "0")}:00`

export function ChipsDemo() {
  const [preset, setPreset] = React.useState("Typical · 5")
  return (
    <div className="flex flex-col gap-5 rounded-lg bg-background-default p-6 inset-ring inset-ring-stroke-subtle">
      <Row label="Chip · white and grey, static">
        <Chip label="Tower A" icon={<BuildingIcon />} />
        <Chip label="Floor 1" icon={<ZoneIcon />} />
        <Chip label="Missing building" />
        <Chip background="grey" label="Tower A" icon={<BuildingIcon />} />
        <Chip background="grey" label="Level 12" />
      </Row>
      <Row label="ChipButton · clickable (hover and focus), text only: air permeability presets">
        {["Leaky · 15", "Typical · 5", "Tight · 3"].map((p) => (
          <ChipButton key={p} label={p} aria-pressed={preset === p} onClick={() => setPreset(p)} />
        ))}
        <ChipButton label="New Building" icon={<BuildingIcon />} />
        <ChipButton background="grey" label="Disabled" disabled />
      </Row>
      <Row label="Icon only · Flux KindChip and the / picker (the label is the tooltip)">
        <Chip background="grey" showLabel={false} label="Building" icon={<BuildingIcon />} />
        <Chip background="grey" showLabel={false} label="Zone" icon={<ZoneIcon />} />
        <Chip background="grey" showLabel={false} label="File" icon={<FileIcon />} />
        <Chip background="grey" showLabel={false} label="Command" icon={<TerminalIcon />} />
      </Row>
      <Row label="AIContextChip · its own chip under the umbrella">
        <AIContextSelectionChip selection={{ kind: "zone", label: "Hotel_Tower_2_L01" }} onRemove={() => {}} />
        <AIContextChip status="sent" label="Hotel_Tower_2_L01" detail="Selection" />
        <AIContextChip status="error" label="Hotel_Tower_2_L01" onRetry={() => {}} onRemove={() => {}} />
      </Row>
      <Row label="Urbanflow only · AgentChip and ZoneEuiChip (colour is data)">
        <AgentChip label="@tuner-agent" color="#0D9488" />
        <AgentChip label="@tuner-agent" color="#FDE047" />
        <ZoneEuiChip value="317–333" color="#4CC21F" />
        <ZoneEuiChip value="321–338" color="#A6BF1E" />
        <ZoneEuiChip value="326–344" color="#C9661C" />
      </Row>
    </div>
  )
}

export function PanelMetricDemo() {
  const [selected, setSelected] = React.useState("b")
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex w-80 flex-col gap-4 rounded-lg bg-background-default p-4 inset-ring inset-ring-stroke-subtle">
        <PanelSection
          title="Predicted EUI"
          subtitle="Area-weighted, per zone"
          help={<HelpIcon aria-label="How this is estimated" className="size-3.5 text-texticons-placeholder" />}
          action={<Toggle aria-label="Show on model" defaultChecked />}
        >
          <Metric size="large" label="EUI (building total)" value="88.5" unit="kWh/m²/yr" subtext="Range 87.7 – 89.4"
            delta={<MetricDelta value="-5.1" percent="8%" direction="down" target="vs Baseline" tone="improvement" />} />
          <div className="grid grid-cols-2 gap-3">
            <Metric label="Peak cooling load" value="412" unit="kW" qualifier="· upper bound" info={<InfoIcon aria-label="Method" className="size-3.5 text-texticons-placeholder" />} />
            <Metric label="GFA" value="55.7k" unit="m²" />
            <Metric size="small" label="Lighting" value="12.4" unit="kWh/m²" />
            <Metric size="small" label="Equipment" loading />
          </div>
        </PanelSection>
        <PanelSection title="End uses" collapsible defaultOpen={false}>
          <Metric layout="inline" label="Cooling" value="41.2" unit="kWh/m²" />
        </PanelSection>
        <PanelSection title="Past runs" padding="flush">
          <RunRow status="running" name="Annual · Option C" details="Full simulation · 9 Dec 26, 10:12" progress="Simulating (42%)" time="1m 02s" />
          <RunRow status="completed" name="Annual · Option B" details="Full simulation · 8 Dec 26, 17:40" time="2m 14s"
            results={[{ label: "Site EUI", value: "138", unit: "kWh/m²" }, { label: "Op carbon", value: "69", unit: "kgCO₂/m²" }]}
            selected={selected === "b"} onSelect={() => setSelected("b")} />
          <RunRow status="completed" name="Annual · Option A" details="Full simulation · 8 Dec 26, 16:05" time="2m 01s"
            selected={selected === "a"} onSelect={() => setSelected("a")} />
          <RunRow status="failed" name="Annual · Option D" details="Full simulation · 8 Dec 26, 15:20" error="Weather file could not be read. Credits refunded." time="0m 12s" onDiscard={() => {}} />
          <RunRow status="queued" name="Annual · Option E" details="Full simulation · 9 Dec 26, 10:14" className="border-b-0" />
        </PanelSection>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-lg bg-background-default p-4 inset-ring inset-ring-stroke-subtle">
          <SliderField label="Time" valueLabel="14:00" defaultValue={[14]} min={0} max={23} formatValue={hours} />
          <SliderField label="Day" labelPosition="left" valueLabel="172" defaultValue={[172]} min={1} max={365} />
          <Slider defaultValue={[8, 17]} min={0} max={23} formatValue={hours} aria-label="Occupied hours" />
          <Slider defaultValue={[40]} disabled aria-label="Disabled" />
          <div className="flex flex-wrap items-center gap-3">
            <SegmentedControl options={["Massing", "Floor plan"]} defaultValue="Massing" />
            <SegmentedControl size="compact" options={["1×", "2×", "4×"]} defaultValue="1×" />
            <SegmentedControl size="compact" options={["Day", "Year"]} defaultValue="Day" />
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-lg bg-background-light p-4">
          <Legend container="floating" title="Land use" className="w-60">
            <LegendItem color="var(--color-misc-yellow)" label="Residential" value="12" />
            <LegendItem color="var(--color-misc-red)" label="Commercial" value="8" />
            <LegendItem color="var(--color-misc-indigo)" label="Civic" value="3" muted />
          </Legend>
          <Legend type="ramp" title="Predicted EUI" units="kWh/m²/yr" minLabel="Lowest 69" midLabel="Average 88" maxLabel="Highest 112" />
          <Legend type="distribution" container="floating" title="Predicted EUI" units="kWh/m²/yr" minLabel="Lowest 69" maxLabel="Highest 112"
            bins={[1, 1, 2, 4, 6, 9, 12, 15, 18, 20, 19, 16, 13, 10, 8, 6, 4, 3, 2, 1, 1]} />
        </div>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { BoxIcon, ParameterIcon, WindIcon } from "@urbanflow/icons"

import { DecisionBlock, EstimateBlock } from "@/registry/ui/brief-blocks"
import { GraphConnector, GraphNode, GraphStatus } from "@/registry/ui/graph"
import { Metric } from "@/registry/ui/metric"
import { PlaybackBar } from "@/registry/ui/playback-bar"
import { ReportContentsItem, ReportRow } from "@/registry/ui/report"

const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`

export function GraphReportDemo() {
  const [day, setDay] = React.useState(80)
  const [minute, setMinute] = React.useState(795)
  const [playing, setPlaying] = React.useState(false)
  const [span, setSpan] = React.useState<"day" | "year">("day")
  const [speed, setSpeed] = React.useState<"1" | "2" | "4">("1")
  const [section, setSection] = React.useState("summary")
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 rounded-lg bg-background-light p-6">
        <div className="flex flex-wrap items-center gap-3">
          {(["cached", "stale", "running", "updated", "failed", "blocked"] as const).map((s) => (
            <GraphStatus key={s} status={s} />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-0">
          <GraphNode kind="input" title="weather_file" mono icon={<ParameterIcon />} details="SGP Paya Lebar TMYx" />
          <GraphConnector flow="data" length={48} />
          <GraphNode title="run_annual" mono icon={<BoxIcon />} status="running" details="EnergyPlus · annual" selected />
          <GraphConnector flow="data" length={48} />
          <GraphNode kind="compact" title="Mixer" icon={<WindIcon />} />
        </div>
        <div className="flex flex-wrap items-start gap-4">
          <GraphNode title="Air handling unit" icon={<BoxIcon />} details={"Supply fan\nCooling coil\nHeating coil"} />
          <GraphNode kind="unresolved" title="Chiller 2" icon={<BoxIcon />} note="Named in the model but couldn’t be read." />
          <div className="flex flex-col gap-2">
            <GraphConnector flow="supply" />
            <GraphConnector flow="return" />
            <GraphConnector flow="relationship" />
            <GraphConnector flow="data" />
            <GraphConnector flow="supply" state="selected" />
            <GraphConnector flow="supply" state="dimmed" />
          </div>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[328px_1fr]">
        <PlaybackBar
          time={`Day ${day}, ${hhmm(minute)} UTC+08:00`}
          sunPosition="Sun 64° up, 212° SW"
          day={day}
          onDayChange={setDay}
          dayLabel={String(day)}
          minute={minute}
          onMinuteChange={setMinute}
          timeLabel={hhmm(minute)}
          playing={playing}
          onPlayingChange={setPlaying}
          span={span}
          onSpanChange={setSpan}
          speed={speed}
          onSpeedChange={setSpeed}
        />
        <div className="flex flex-col gap-3">
          <EstimateBlock status="screening" basis="From floor area and archetype defaults; replaced when the models run." uncertainty="Uncertainty ±25 %">
            <Metric size="large" label="Site EUI" value="142" unit="kWh/m²/yr" />
            <Metric size="large" label="Op carbon" value="71" unit="kgCO₂/m²" />
            <Metric size="large" label="Peak cooling" value="412" unit="kW" />
          </EstimateBlock>
          <EstimateBlock status="simulated" statusLabel="Simulated · Annual run B" basis="EnergyPlus · annual · SGP Paya Lebar TMYx">
            <Metric size="large" label="Site EUI" value="138" unit="kWh/m²/yr" />
            <Metric size="large" label="Op carbon" value="69" unit="kgCO₂/m²" />
          </EstimateBlock>
          <DecisionBlock question="Which glazing goes on the south façade?" options="Default: Low-e double · other: triple, solar-control film" onComment={() => {}} />
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-[200px_1fr]">
        <nav aria-label="Contents" className="flex flex-col">
          {[
            ["summary", 1, "Executive summary"],
            ["baseline", 1, "Baseline"],
            ["loads", 2, "Loads by floor"],
            ["measures", 1, "Measures"],
          ].map(([id, level, label]) => (
            <ReportContentsItem key={id} level={level as 1 | 2} current={section === id} onClick={() => setSection(id as string)}>
              {label}
            </ReportContentsItem>
          ))}
        </nav>
        <div className="flex flex-col">
          <ReportRow format="pdf" title="Energy audit report" template="Default" author="Yu Qian" updated="10 Nov 26, 21:01" onOpen={() => {}} onDownload={() => {}} onDelete={() => {}} />
          <ReportRow format="docx" title="Retrofit options" template="Green Mark" author="Pei Ning" updated="8 Nov 26, 14:12" selected onOpen={() => {}} onDownload={() => {}} onDelete={() => {}} />
        </div>
      </div>
    </div>
  )
}

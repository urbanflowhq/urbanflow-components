"use client"

import * as React from "react"

import { ActivityRow } from "@/registry/ui/activity-row"
import { ArtifactCard } from "@/registry/ui/artifact-card"
import { Checkpoint } from "@/registry/ui/checkpoint"
import { OutputConsole } from "@/registry/ui/output-console"

const log = `EnergyPlus Starting Simulation at 12/10/26 11:42
Initializing Simulation
Warming up {1}
Starting Simulation at 01/01 for RUN PERIOD 1
Updating Shadowing Calculations, Start Date=01/21
Continuing Simulation at 01/21 for RUN PERIOD 1`

export function FluxChatDemo() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3 rounded-lg bg-background-default p-4 inset-ring inset-ring-stroke-subtle">
        <ActivityRow state="running">Opening Base.3dm</ActivityRow>
        <ActivityRow state="done" action="Open" onAction={() => {}}>Opened Base.3dm</ActivityRow>
        <ActivityRow state="offer" action="Re-run" onAction={() => {}} link="Open in Workflows" onLink={() => {}} onDismiss={() => {}}>
          Weather file changed since the last run
        </ActivityRow>
        <ActivityRow state="failed" action="Retry" onAction={() => {}}>Couldn’t open Base.3dm</ActivityRow>
        <Checkpoint runId="a3f9c2e1" detail="Annual · SGP Paya Lebar TMYx" />
        <OutputConsole engine="Python" state="done" output={"zones = model.zones()\nprint(len(zones))\n55"} className="max-h-64" />
      </div>
      <div className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <ArtifactCard title="Retrofit summary.html" path="outputs/retrofit-summary.html" preview={{ type: "page" }} onOpen={() => {}} />
          <ArtifactCard title="zone_eui.csv" path="outputs/zone_eui.csv" preview={{ type: "text", text: "zone,eui_kwh_m2\nLevel 1 office,92.4\nLevel 2 office,88.1\nWarehouse,61.0" }} onOpen={() => {}} />
          <ArtifactCard title="Massing.png" path="outputs/massing.png" preview={{ type: "image" }} onOpen={() => {}} />
          <ArtifactCard title="model.idf" path="outputs/model.idf" preview={{ type: "none", notice: "No preview for this file type" }} onOpen={() => {}} />
        </div>
        <OutputConsole engine="EnergyPlus" state="waiting" />
        <OutputConsole engine="EnergyPlus" state="running" output={log} className="max-h-40" />
        <OutputConsole engine="EnergyPlus" state="failed" output={"** Severe  ** Weather file could not be read\n**  Fatal  ** Program terminates"} />
      </div>
    </div>
  )
}

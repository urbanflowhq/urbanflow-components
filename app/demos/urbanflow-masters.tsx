"use client"

import * as React from "react"
import { AddBuildingIcon, HelpIcon, SearchIcon, SelectObjectIcon } from "@urbanflow/icons"

import { Button } from "@/registry/ui/button"
import { Card } from "@/registry/ui/card"
import { EmptyState } from "@/registry/ui/empty-state"
import { Kbd, KbdGroup } from "@/registry/ui/kbd"
import { OnboardingStepCard } from "@/registry/ui/onboarding-step-card"
import { PropertyRow } from "@/registry/ui/property-row"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableSelectCell } from "@/registry/ui/table"
import { TextField } from "@/registry/ui/text-field"

const rows = [
  { id: "sub", name: "Substructure", carbon: 412 },
  { id: "sup", name: "Superstructure", carbon: 1240 },
  { id: "env", name: "Envelope", carbon: 806 },
]

export function UrbanflowMastersDemo() {
  const [picked, setPicked] = React.useState("sup")
  const [sort, setSort] = React.useState<"ascending" | "descending">("descending")
  const [height, setHeight] = React.useState("3.6")
  const sorted = [...rows].sort((a, b) => (sort === "ascending" ? a.carbon - b.carbon : b.carbon - a.carbon))
  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-label-small text-texticons-primary">Billing</p>
          <p className="text-paragraph-small text-texticons-secondary">Static card: groups content on a page.</p>
        </Card>
        <Card interactive onClick={() => {}}>
          <p className="text-label-small text-texticons-primary">Custom assembly</p>
          <p className="text-paragraph-small text-texticons-secondary">Clickable: hover and focus.</p>
        </Card>
        <Card interactive selected>
          <p className="text-label-small text-texticons-primary">Selected</p>
          <p className="text-paragraph-small text-texticons-secondary">Stroke/selected ring.</p>
        </Card>
        <Card disabled>
          <p className="text-label-small text-texticons-primary">Disabled</p>
          <p className="text-paragraph-small text-texticons-secondary">50% opacity.</p>
        </Card>
        <Card padding="flush" className="md:col-span-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10" />
                <TableHead>Assembly</TableHead>
                <TableHead align="right" sort={sort} onSort={() => setSort(sort === "ascending" ? "descending" : "ascending")}>
                  Embodied carbon (tCO₂e)
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((r) => (
                <TableRow key={r.id} interactive selected={picked === r.id} highlighted={r.id === "env"} onClick={() => setPicked(r.id)}>
                  <TableSelectCell selected={picked === r.id} label={r.name} />
                  <TableCell>{r.name}</TableCell>
                  <TableCell type="number">{r.carbon.toLocaleString("en")}</TableCell>
                </TableRow>
              ))}
              <TableRow total>
                <TableCell />
                <TableCell>Total</TableCell>
                <TableCell type="number">2,458</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card padding="flush">
          <EmptyState icon={<SelectObjectIcon />} title="Nothing selected" description="Select a building to edit its properties." />
        </Card>
        <Card padding="flush">
          <EmptyState icon={<SearchIcon />} title="No results" description="Try another name." action={<Button size="micro">Clear search</Button>} />
        </Card>
        <Card padding="flush">
          <EmptyState size="page" icon={<AddBuildingIcon />} title="No buildings yet" description="Draw a massing or import a model." action={<Button variant="primary">Add building</Button>} />
        </Card>
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex w-72 flex-col gap-4 rounded-lg bg-background-default p-4 inset-ring inset-ring-stroke-subtle">
          <PropertyRow label="Floor height" htmlFor="fh" provenance="From Archetype default">
            <TextField id="fh" defaultValue="3.2" unit="m" />
          </PropertyRow>
          <PropertyRow label="Floor height" htmlFor="fh2" help={<HelpIcon aria-label="Floor to floor" className="size-3.5 text-texticons-placeholder" />}
            onReset={() => setHeight("3.2")} provenance={height === "3.2" ? "From Archetype default" : "Edited · Archetype default is 3.2 m"}>
            <TextField id="fh2" value={height} onChange={(e) => setHeight(e.currentTarget.value)} unit="m" />
          </PropertyRow>
          <PropertyRow label="Wall U-value" htmlFor="u" provenance="From survey drawings">
            <TextField id="u" defaultValue="0.35" unit="W/m²K" />
          </PropertyRow>
          <PropertyRow label="Floor height" htmlFor="fh3" provenance="3 floors selected; they differ">
            <TextField id="fh3" placeholder="Mixed" unit="m" />
          </PropertyRow>
          <PropertyRow label="Window to wall ratio" htmlFor="wwr">
            <TextField id="wwr" defaultValue="120" unit="%" state="error" helpText="Enter 0 to 100" />
          </PropertyRow>
        </div>
        <OnboardingStepCard
          title="What are you using Urbanflow for?"
          description="Pick a starting point. You can change this later."
          step="2 of 7"
          onClose={() => {}}
          onBack={() => {}}
          onContinue={() => {}}
        >
          <div className="h-24 rounded-md bg-background-light" />
        </OnboardingStepCard>
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-paragraph-small text-texticons-secondary">
            Search <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
          </p>
          <p className="flex items-center gap-2 text-paragraph-small text-texticons-secondary">
            Snap to grid <Kbd>⇧</Kbd>
          </p>
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-background-inverse px-2 py-1 text-label-xsmall text-texticons-inverse-primary">
            Undo <KbdGroup><Kbd context="inverse">⌘</Kbd><Kbd context="inverse">Z</Kbd></KbdGroup>
          </span>
        </div>
      </div>
    </div>
  )
}

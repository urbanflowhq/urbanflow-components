import * as React from "react"

import { cn } from "@/lib/utils"

type GraphStatusValue = "cached" | "stale" | "running" | "updated" | "failed" | "blocked"

const statusStyle: Record<GraphStatusValue, { dot: string; label: string }> = {
  cached: { dot: "bg-neutral-30", label: "cached" },
  stale: { dot: "bg-caution-primary", label: "will re-run" },
  running: { dot: "bg-info-primary", label: "running" },
  updated: { dot: "bg-success-primary", label: "updated" },
  failed: { dot: "bg-critical-primary", label: "failed" },
  blocked: { dot: "bg-neutral-20", label: "blocked" },
}

function GraphStatus({
  status,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { status: GraphStatusValue; label?: React.ReactNode }) {
  const s = statusStyle[status]
  return (
    <span data-slot="graph-status" data-status={status} className={cn("inline-flex shrink-0 items-center gap-1.5", className)} {...props}>
      <span aria-hidden className={cn("size-2 rounded-full", s.dot, status === "running" && "animate-pulse motion-reduce:animate-none")} />
      <span className="text-paragraph-xsmall text-texticons-secondary">{label ?? s.label}</span>
    </span>
  )
}

function GraphPort({ side, className, ...props }: React.ComponentProps<"span"> & { side: "left" | "right" | "top" | "bottom" }) {
  return (
    <span
      data-slot="graph-port"
      data-side={side}
      className={cn(
        "absolute size-2 rounded-full border-[1.5px] border-info-primary bg-background-default",
        side === "left" && "top-1/2 -left-1 -translate-y-1/2",
        side === "right" && "top-1/2 -right-1 -translate-y-1/2",
        side === "top" && "-top-1 left-1/2 -translate-x-1/2",
        side === "bottom" && "-bottom-1 left-1/2 -translate-x-1/2",
        className
      )}
      {...props}
    />
  )
}

function GraphNode({
  kind = "node",
  title,
  icon,
  status,
  details,
  note,
  mono = false,
  selected = false,
  ports = true,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  kind?: "node" | "input" | "compact" | "unresolved"
  title: React.ReactNode
  icon?: React.ReactNode
  status?: GraphStatusValue
  details?: React.ReactNode
  note?: React.ReactNode
  mono?: boolean
  selected?: boolean
  ports?: boolean
}) {
  const compact = kind === "compact"
  const dashed = kind === "input" || kind === "unresolved"
  return (
    <div
      data-slot="graph-node"
      data-kind={kind}
      data-selected={selected || undefined}
      className={cn(
        "relative flex flex-col rounded-md border bg-background-default transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        compact ? "w-[140px]" : "w-60",
        dashed ? "border-dashed" : "border-solid",
        selected ? "border-info-primary bg-background-info" : "border-stroke-strong hover:border-info-primary",
        className
      )}
      {...props}
    >
      <div className={cn("flex items-center gap-2", compact ? "px-3 py-2" : "p-3")}>
        {icon != null && <span className="flex shrink-0 text-texticons-secondary [&_svg]:size-4">{icon}</span>}
        <span className={cn("min-w-0 flex-1 truncate text-label-small text-texticons-primary", mono && "font-mono")}>{title}</span>
        {status && <GraphStatus status={status} />}
      </div>
      {!compact && (details != null || note != null || children != null) && (
        <div
          className={cn(
            "flex flex-col gap-1 px-3 pb-3 text-paragraph-xsmall whitespace-pre-line text-texticons-secondary",
            kind === "unresolved" ? "pt-0" : "border-t border-stroke-default pt-2"
          )}
        >
          {details}
          {note != null && <span>{note}</span>}
          {children}
        </div>
      )}
      {ports && (
        <>
          <GraphPort side="left" className={compact ? undefined : "top-4 translate-y-0"} />
          <GraphPort side="right" className={compact ? undefined : "top-4 translate-y-0"} />
        </>
      )}
    </div>
  )
}

type GraphFlow = "supply" | "return" | "relationship" | "data"

const flowStroke: Record<GraphFlow, { color: string; width: number; dash?: string; arrow: boolean }> = {
  supply: { color: "var(--color-info-primary)", width: 1.5, arrow: true },
  return: { color: "var(--color-texticons-secondary)", width: 1.5, dash: "5 4", arrow: true },
  relationship: { color: "var(--color-texticons-secondary)", width: 1.5, dash: "2 4", arrow: false },
  data: { color: "var(--color-neutral-30)", width: 1.25, arrow: false },
}

function graphEdgeStyle(flow: GraphFlow, state: "default" | "selected" | "dimmed" = "default") {
  const f = flowStroke[flow]
  return {
    stroke: f.color,
    strokeWidth: state === "selected" ? 3 : f.width,
    strokeDasharray: f.dash,
    opacity: state === "dimmed" ? 0.16 : 1,
    arrow: f.arrow,
  }
}

function GraphConnector({
  flow = "supply",
  state = "default",
  length = 160,
  className,
  ...props
}: Omit<React.ComponentProps<"svg">, "width" | "height"> & {
  flow?: GraphFlow
  state?: "default" | "selected" | "dimmed"
  length?: number
}) {
  const s = graphEdgeStyle(flow, state)
  const id = React.useId()
  return (
    <svg
      data-slot="graph-connector"
      data-flow={flow}
      width={length}
      height={16}
      viewBox={`0 0 ${length} 16`}
      fill="none"
      aria-hidden
      className={className}
      style={{ opacity: s.opacity }}
      {...props}
    >
      {s.arrow && (
        <defs>
          <marker id={id} viewBox="0 0 6 8" refX="6" refY="4" markerWidth="6" markerHeight="8" orient="auto">
            <path d="M0 0.5L5.5 4L0 7.5" stroke={s.stroke} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </marker>
        </defs>
      )}
      <line
        x1={0}
        y1={8}
        x2={length - 1}
        y2={8}
        stroke={s.stroke}
        strokeWidth={s.strokeWidth}
        strokeDasharray={s.strokeDasharray}
        strokeLinecap="round"
        markerEnd={s.arrow ? `url(#${id})` : undefined}
      />
    </svg>
  )
}

export { GraphNode, GraphPort, GraphStatus, GraphConnector, graphEdgeStyle, type GraphFlow, type GraphStatusValue }

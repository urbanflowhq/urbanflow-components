import * as React from "react"
import { AlertTriangleIcon, CheckIcon, TimeIcon, TrashIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { IconButton } from "@/registry/ui/icon-button"
import { Spinner } from "@/registry/ui/spinner"

type RunStatus = "queued" | "running" | "completed" | "failed"
type RunResult = { label: React.ReactNode; value: React.ReactNode; unit?: React.ReactNode }

function StatusIcon({ status }: { status: RunStatus }) {
  if (status === "running") return <Spinner size={16} aria-label="Running" />
  if (status === "completed") return <CheckIcon aria-label="Completed" className="size-4 shrink-0 text-texticons-success-primary" />
  if (status === "failed") return <AlertTriangleIcon aria-label="Failed" className="size-4 shrink-0 text-texticons-critical-primary" />
  return <TimeIcon aria-label="Queued" className="size-4 shrink-0 text-texticons-placeholder" />
}

function RunRow({
  status,
  name,
  details,
  progress,
  error,
  time,
  results,
  selected = false,
  onSelect,
  onDiscard,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onSelect" | "results"> & {
  status: RunStatus
  name: React.ReactNode
  details?: React.ReactNode
  progress?: React.ReactNode
  error?: React.ReactNode
  time?: React.ReactNode
  results?: RunResult[]
  selected?: boolean
  onSelect?: () => void
  onDiscard?: () => void
}) {
  const selectable = status === "completed" && onSelect != null
  const discardable = status === "failed" && onDiscard != null
  const trailing = status === "queued" ? time ?? "Waiting" : time
  return (
    <div
      data-slot="run-row"
      data-status={status}
      data-selected={selected || undefined}
      className={cn(
        "group/run relative flex items-start gap-2 border-b border-stroke-subtle px-3 py-2 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        status === "failed" ? "bg-background-light" : selected ? "bg-info-xxxlight" : "bg-background-default",
        selectable && !selected && "hover:bg-background-light",
        className
      )}
      {...props}
    >
      <span className="flex h-4 items-center">
        <StatusIcon status={status} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {selectable ? (
          <button
            type="button"
            onClick={onSelect}
            aria-pressed={selected}
            className="truncate text-left text-label-xsmall text-texticons-primary outline-none after:absolute after:inset-0 focus-visible:after:shadow-focus"
          >
            {name}
          </button>
        ) : (
          <span className="truncate text-label-xsmall text-texticons-primary">{name}</span>
        )}
        {details != null && <span className="truncate text-paragraph-xsmall text-texticons-secondary">{details}</span>}
        {status === "running" && progress != null && <span className="text-paragraph-xsmall text-texticons-secondary">{progress}</span>}
        {status === "failed" && error != null && <span className="text-paragraph-xsmall text-texticons-critical-primary">{error}</span>}
        {status === "completed" && results && results.length > 0 && (
          <span className="flex flex-wrap gap-x-2">
            {results.map((r, i) => (
              <span key={i} className="inline-flex items-baseline gap-1">
                <span className="text-paragraph-xsmall text-texticons-secondary">{r.label}</span>
                <span className="font-mono text-chart-query text-texticons-primary">{r.value}</span>
                {r.unit != null && <span className="font-mono text-chart-query text-texticons-secondary">{r.unit}</span>}
              </span>
            ))}
          </span>
        )}
      </div>
      {trailing != null && (
        <span className={cn("shrink-0 font-mono text-chart-query text-texticons-secondary", discardable && "group-hover/run:hidden group-focus-within/run:hidden")}>
          {trailing}
        </span>
      )}
      {discardable && (
        <IconButton
          label="Discard run"
          variant="tertiary"
          size="micro"
          onClick={onDiscard}
          className={cn("relative -my-0.5", trailing != null && "hidden group-hover/run:inline-flex group-focus-within/run:inline-flex")}
        >
          <TrashIcon />
        </IconButton>
      )}
    </div>
  )
}

export { RunRow, type RunStatus, type RunResult }

import * as React from "react"
import { MessageIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { IconButton } from "@/registry/ui/icon-button"

function EstimateBlock({
  status,
  statusLabel,
  basis,
  uncertainty,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  status: "screening" | "simulated"
  statusLabel?: React.ReactNode
  basis?: React.ReactNode
  uncertainty?: React.ReactNode
}) {
  const figures = React.Children.toArray(children)
  return (
    <section
      data-slot="estimate-block"
      data-status={status}
      className={cn("flex w-full flex-col overflow-hidden rounded-lg bg-background-default inset-ring inset-ring-stroke-default", className)}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-stroke-default px-4 py-2">
        <Badge type={status === "simulated" ? "success" : "default"}>
          {statusLabel ?? (status === "simulated" ? "Simulated" : "Screening estimate")}
        </Badge>
        {basis != null && <span className="min-w-0 flex-1 text-paragraph-xsmall text-texticons-secondary">{basis}</span>}
      </div>
      <div className="grid" style={{ gridTemplateColumns: `repeat(${Math.max(1, Math.min(3, figures.length))}, minmax(0, 1fr))` }}>
        {figures.map((f, i) => (
          <div key={i} className="min-w-0 border-stroke-subtle p-4 not-last:border-r">
            {f}
          </div>
        ))}
      </div>
      {uncertainty != null && (
        <div className="border-t border-stroke-subtle px-4 py-2 text-paragraph-xsmall text-texticons-secondary">{uncertainty}</div>
      )}
    </section>
  )
}

function DecisionBlock({
  question,
  options,
  onComment,
  className,
  ...props
}: React.ComponentProps<"section"> & {
  question: React.ReactNode
  options?: React.ReactNode
  onComment?: () => void
}) {
  return (
    <section
      data-slot="decision-block"
      className={cn("flex w-full items-center gap-3 rounded-lg bg-background-default px-4 py-3 inset-ring inset-ring-stroke-default", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-label-small text-texticons-primary">{question}</p>
        {options != null && <p className="text-paragraph-small text-texticons-secondary">{options}</p>}
      </div>
      {onComment && (
        <IconButton label="Comment" variant="tertiary" onClick={onComment}>
          <MessageIcon />
        </IconButton>
      )}
    </section>
  )
}

export { EstimateBlock, DecisionBlock }

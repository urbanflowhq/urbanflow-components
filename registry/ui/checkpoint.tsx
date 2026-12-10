import * as React from "react"
import { VersionIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"

function Checkpoint({
  runId,
  detail,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  runId: string
  detail?: React.ReactNode
}) {
  return (
    <div data-slot="checkpoint" className={cn("flex min-h-4 items-center gap-2", className)} {...props}>
      <VersionIcon aria-hidden className="size-3.5 shrink-0 text-texticons-secondary" />
      <span className="shrink-0 font-mono text-chart-query text-texticons-primary">{runId}</span>
      {detail != null && <span className="min-w-0 truncate text-paragraph-xsmall text-texticons-secondary">{detail}</span>}
      <span aria-hidden className="h-px min-w-6 flex-1 bg-stroke-default" />
    </div>
  )
}

export { Checkpoint }

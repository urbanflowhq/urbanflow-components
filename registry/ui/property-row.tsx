import * as React from "react"

import { cn } from "@/lib/utils"

function PropertyRow({
  label,
  htmlFor,
  help,
  provenance,
  onReset,
  resetLabel = "Reset",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  label: React.ReactNode
  htmlFor?: string
  help?: React.ReactNode
  provenance?: React.ReactNode
  onReset?: () => void
  resetLabel?: React.ReactNode
}) {
  return (
    <div data-slot="property-row" className={cn("flex flex-col gap-1", className)} {...props}>
      <div className="flex min-h-4 items-center gap-1">
        <label htmlFor={htmlFor} className="truncate text-label-xsmall text-texticons-primary">
          {label}
        </label>
        {help}
        <span className="flex-1" />
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-xs text-label-xsmall text-texticons-link-primary outline-none hover:underline focus-visible:shadow-focus"
          >
            {resetLabel}
          </button>
        )}
      </div>
      {children}
      {provenance != null && <p className="text-paragraph-xsmall text-texticons-secondary">{provenance}</p>}
    </div>
  )
}

export { PropertyRow }

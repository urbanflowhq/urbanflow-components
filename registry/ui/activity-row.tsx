import * as React from "react"
import { AlertTriangleIcon, ArrowReloadIcon, CheckIcon, CloseIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Spinner } from "@/registry/ui/spinner"

type ActivityState = "running" | "done" | "offer" | "failed"

const textButton = "shrink-0 cursor-pointer rounded-xs text-paragraph-xsmall outline-none hover:underline focus-visible:shadow-focus"

function ActivityRow({
  state = "done",
  action,
  onAction,
  link,
  onLink,
  onDismiss,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  state?: ActivityState
  action?: React.ReactNode
  onAction?: () => void
  link?: React.ReactNode
  onLink?: () => void
  onDismiss?: () => void
}) {
  const failed = state === "failed"
  return (
    <div
      data-slot="activity-row"
      data-state={state}
      role={state === "running" ? "status" : undefined}
      className={cn(
        "flex min-h-5 items-center gap-2 text-paragraph-xsmall [&_svg]:size-3.5 [&_svg]:shrink-0",
        failed ? "rounded-md bg-background-caution px-2 py-1 text-caution-heavy" : "py-0.5 text-texticons-secondary",
        className
      )}
      {...props}
    >
      {state === "running" ? (
        <Spinner size={14} aria-label="Working" />
      ) : state === "done" ? (
        <CheckIcon aria-hidden className="text-texticons-secondary" />
      ) : state === "offer" ? (
        <ArrowReloadIcon aria-hidden className="text-texticons-secondary" />
      ) : (
        <AlertTriangleIcon aria-hidden />
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {action != null && onAction && (
        <button type="button" onClick={onAction} className={cn(textButton, failed ? "text-caution-heavy" : "text-texticons-primary")}>
          {action}
        </button>
      )}
      {link != null && onLink && (
        <button type="button" onClick={onLink} className={cn(textButton, "text-texticons-link-primary")}>
          {link}
        </button>
      )}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          className="flex shrink-0 cursor-pointer rounded-xs text-texticons-placeholder outline-none hover:text-texticons-secondary focus-visible:shadow-focus"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

export { ActivityRow, type ActivityState }

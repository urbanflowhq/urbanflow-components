"use client"

import * as React from "react"
import { CheckIcon, CopyIcon, TerminalIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Badge } from "@/registry/ui/badge"

type ConsoleState = "waiting" | "running" | "done" | "failed"

const status = {
  waiting: { type: "default", label: "Waiting" },
  running: { type: "info", label: "Running" },
  done: { type: "success", label: "Done" },
  failed: { type: "critical", label: "Failed" },
} as const

function OutputConsole({
  engine,
  engineIcon,
  state = "running",
  output,
  waitingText = "Starts automatically when capacity is available.",
  copyable = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  engine: React.ReactNode
  engineIcon?: React.ReactNode
  state?: ConsoleState
  output?: string
  waitingText?: React.ReactNode
  copyable?: boolean
}) {
  const body = React.useRef<HTMLPreElement>(null)
  const [copied, setCopied] = React.useState(false)
  React.useEffect(() => {
    if (state === "running" && body.current) body.current.scrollTop = body.current.scrollHeight
  }, [output, state])
  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1500)
    return () => window.clearTimeout(t)
  }, [copied])
  const s = status[state]
  return (
    <div
      data-slot="output-console"
      data-state={state}
      className={cn("flex w-full flex-col overflow-hidden rounded-lg bg-background-inverse", className)}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-background-inverse-secondary px-3 py-2">
        <span aria-hidden className="flex text-texticons-inverse-primary [&_svg]:size-4">
          {engineIcon ?? <TerminalIcon />}
        </span>
        <span className="min-w-0 flex-1 truncate text-label-small text-texticons-inverse-primary">{engine}</span>
        <Badge type={s.type} role="status">
          {s.label}
        </Badge>
        {copyable && output != null && output !== "" && (
          <button
            type="button"
            aria-label={copied ? "Copied" : "Copy output"}
            onClick={() => {
              void navigator.clipboard?.writeText(output).then(() => setCopied(true))
            }}
            className="flex cursor-pointer rounded-xs text-texticons-inverse-secondary outline-none hover:text-texticons-inverse-primary focus-visible:shadow-focus [&_svg]:size-4"
          >
            {copied ? <CheckIcon aria-hidden /> : <CopyIcon aria-hidden />}
          </button>
        )}
      </div>
      <pre
        ref={body}
        data-slot="output-console-body"
        className="min-h-14 flex-1 overflow-auto p-3 font-mono text-chart-query break-words whitespace-pre-wrap text-texticons-inverse-secondary"
      >
        {state === "waiting" && !output ? waitingText : output}
      </pre>
    </div>
  )
}

export { OutputConsole, type ConsoleState }

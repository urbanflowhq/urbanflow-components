import * as React from "react"
import { ArrowDownIcon, ArrowUpIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Spinner } from "@/registry/ui/spinner"

const deltaTone = {
  improvement: { text: "text-texticons-success-primary", badge: "success" },
  regression: { text: "text-texticons-critical-primary", badge: "critical-light" },
  neutral: { text: "text-texticons-secondary", badge: "default" },
} as const

function MetricDelta({
  value,
  percent,
  direction,
  target,
  tone = "neutral",
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  value?: React.ReactNode
  percent?: React.ReactNode
  direction?: "up" | "down"
  target?: React.ReactNode
  tone?: keyof typeof deltaTone
}) {
  const t = deltaTone[tone]
  return (
    <span data-slot="metric-delta" data-tone={tone} className={cn("inline-flex items-center gap-1.5", className)} {...props}>
      {value != null && <span className={cn("text-label-xsmall", t.text)}>{value}</span>}
      {percent != null && (
        <Badge type={t.badge}>
          {direction === "up" ? <ArrowUpIcon aria-hidden /> : direction === "down" ? <ArrowDownIcon aria-hidden /> : null}
          {percent}
        </Badge>
      )}
      {target != null && <span className="text-paragraph-xsmall text-texticons-secondary">{target}</span>}
    </span>
  )
}

const sizeStyle = {
  large: { label: "text-label-small", value: "text-metric-medium", unit: "text-metric-xsmall" },
  medium: { label: "text-label-xsmall", value: "text-metric-small", unit: "text-metric-xsmall" },
  small: { label: "text-label-xsmall", value: "text-metric-xsmall", unit: "text-chart-query" },
} as const

function Metric({
  label,
  value,
  unit,
  qualifier,
  subtext,
  info,
  delta,
  layout = "stacked",
  size = "medium",
  loading = false,
  loadingText = "Estimating…",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode
  value?: React.ReactNode
  unit?: React.ReactNode
  qualifier?: React.ReactNode
  subtext?: React.ReactNode
  info?: React.ReactNode
  delta?: React.ReactNode
  layout?: "stacked" | "inline"
  size?: keyof typeof sizeStyle
  loading?: boolean
  loadingText?: React.ReactNode
}) {
  const inline = layout === "inline"
  const s = inline ? sizeStyle.small : sizeStyle[size]
  const shown = value == null || value === "" ? "–" : value
  const reading = loading ? (
    <span className="flex items-center gap-2">
      <Spinner size={inline || size === "small" ? 16 : 20} aria-label="Loading value" />
      <span className="text-paragraph-xsmall text-texticons-secondary">{loadingText}</span>
    </span>
  ) : (
    <span className="flex min-w-0 flex-wrap items-baseline gap-x-2">
      <span className={cn("font-mono text-texticons-primary", s.value)}>{shown}</span>
      {unit != null && <span className={cn("font-mono text-texticons-secondary", s.unit)}>{unit}</span>}
      {qualifier != null && <span className="whitespace-nowrap text-paragraph-xsmall text-texticons-secondary">{qualifier}</span>}
    </span>
  )
  if (inline) {
    return (
      <div data-slot="metric" data-layout="inline" className={cn("flex min-h-5 items-center justify-between gap-2", className)} {...props}>
        <span className="flex min-w-0 items-center gap-1">
          <span className="truncate text-paragraph-small text-texticons-secondary">{label}</span>
          {info}
        </span>
        {reading}
      </div>
    )
  }
  return (
    <div data-slot="metric" data-layout="stacked" data-size={size} className={cn("flex flex-col gap-1", className)} {...props}>
      <span className="flex min-w-0 items-center gap-1">
        <span className={cn("truncate text-texticons-primary", s.label)}>{label}</span>
        {info}
      </span>
      {reading}
      {!loading && subtext != null && <span className="text-paragraph-xsmall text-texticons-secondary">{subtext}</span>}
      {!loading && delta}
    </div>
  )
}

export { Metric, MetricDelta }

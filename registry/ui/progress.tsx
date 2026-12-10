"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

const toneFill = {
  neutral: "bg-texticons-primary",
  success: "bg-success-primary",
  caution: "bg-caution-primary",
  critical: "bg-critical-primary",
} as const

type ProgressTone = keyof typeof toneFill

const clamp = (v: number) => Math.min(100, Math.max(0, v))

function Progress({
  className,
  value,
  tone = "neutral",
  baseline,
  baselineLabel,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  tone?: ProgressTone
  baseline?: number
  baselineLabel?: string
}) {
  const clamped = clamp(value ?? 0)
  const bar = (
    <ProgressPrimitive.Root
      data-slot="progress"
      data-tone={tone}
      value={value == null ? value : clamped}
      className={cn("relative h-1 w-full overflow-hidden rounded-full bg-background-medium", baseline == null && className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn("h-full rounded-full transition-[width]", toneFill[tone])}
        style={{ width: `${clamped}%` }}
      />
    </ProgressPrimitive.Root>
  )
  if (baseline == null) return bar
  return (
    <div data-slot="progress-wrapper" className={cn("relative flex h-2.5 w-full items-center", className)}>
      {bar}
      <span
        data-slot="progress-baseline"
        role="img"
        aria-label={baselineLabel ?? `Baseline at ${Math.round(clamp(baseline))}%`}
        title={baselineLabel}
        className="absolute top-0 h-2.5 w-0.5 -translate-x-1/2 rounded-[1px] bg-texticons-tertiary"
        style={{ left: `${clamp(baseline)}%` }}
      />
    </div>
  )
}

function ProgressField({
  label,
  valueLabel,
  className,
  ...props
}: React.ComponentProps<typeof Progress> & {
  label: React.ReactNode
  valueLabel?: React.ReactNode
}) {
  const id = React.useId()
  return (
    <div data-slot="progress-field" className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={id} className="text-paragraph-xsmall text-texticons-secondary">
          {label}
        </span>
        {valueLabel != null && <span className="font-mono text-chart-query text-texticons-secondary">{valueLabel}</span>}
      </div>
      <Progress aria-labelledby={id} {...props} />
    </div>
  )
}

export { Progress, ProgressField, type ProgressTone }

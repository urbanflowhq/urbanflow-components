import * as React from "react"

import { cn } from "@/lib/utils"

const stops = Array.from({ length: 21 }, (_, i) => i)

function LegendItem({
  color,
  icon,
  label,
  value,
  muted = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "color"> & {
  color?: string
  icon?: React.ReactNode
  label: React.ReactNode
  value?: React.ReactNode
  muted?: boolean
}) {
  return (
    <div
      data-slot="legend-item"
      data-muted={muted || undefined}
      className={cn("flex min-h-4 items-center gap-2", muted && "opacity-45", className)}
      {...props}
    >
      {color != null && (
        <span aria-hidden className="size-3.5 shrink-0 rounded-sm inset-ring inset-ring-stroke-default" style={{ backgroundColor: color }} />
      )}
      {icon != null && <span className="flex shrink-0 text-texticons-secondary [&_svg]:size-3.5">{icon}</span>}
      <span className="min-w-0 flex-1 truncate text-paragraph-xsmall text-texticons-secondary">{label}</span>
      {value != null && <span className="shrink-0 font-mono text-chart-query text-texticons-secondary">{value}</span>}
    </div>
  )
}

function LegendRamp({ ramp, bins }: { ramp: "sequential" | "diverging"; bins?: number[] | undefined }) {
  const peak = bins?.length ? Math.max(...bins, 1) : 1
  return (
    <>
      <div aria-hidden className="flex h-2.5 overflow-hidden rounded-sm">
        {stops.map((i) => (
          <span key={i} className="flex-1" style={{ backgroundColor: `var(--color-chart-ramp-${ramp}-${i})` }} />
        ))}
      </div>
      {bins && (
        <div aria-hidden data-slot="legend-distribution" className="flex h-8 items-end gap-px">
          {bins.map((b, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-xs"
              style={{
                height: `${Math.max(2, (b / peak) * 32)}px`,
                backgroundColor: `var(--color-chart-ramp-${ramp}-${Math.round((i / Math.max(1, bins.length - 1)) * 20)})`,
              }}
            />
          ))}
        </div>
      )}
    </>
  )
}

function Legend({
  title,
  units,
  type = "categorical",
  container = "inline",
  ramp = "sequential",
  minLabel,
  midLabel,
  maxLabel,
  bins,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode
  units?: React.ReactNode
  type?: "categorical" | "ramp" | "distribution"
  container?: "inline" | "floating"
  ramp?: "sequential" | "diverging"
  minLabel?: React.ReactNode
  midLabel?: React.ReactNode
  maxLabel?: React.ReactNode
  bins?: number[]
}) {
  return (
    <div
      data-slot="legend"
      data-type={type}
      data-container={container}
      className={cn(
        "flex flex-col gap-1.5",
        container === "floating" && "rounded-lg bg-background-default px-3 py-2 shadow-float",
        className
      )}
      {...props}
    >
      {(title != null || units != null) && (
        <div className="flex items-baseline gap-1">
          {title != null && <span className="text-label-xsmall text-texticons-primary">{title}</span>}
          {units != null && <span className="text-paragraph-xsmall text-texticons-secondary">{units}</span>}
        </div>
      )}
      {type === "categorical" ? (
        <div className="flex flex-col gap-1.5">{children}</div>
      ) : (
        <div className="flex flex-col gap-1">
          <LegendRamp ramp={ramp} bins={type === "distribution" ? bins ?? [] : undefined} />
          <div className="flex justify-between gap-2 text-paragraph-xsmall text-texticons-secondary">
            <span>{minLabel}</span>
            {midLabel != null && <span>{midLabel}</span>}
            <span className="text-right">{maxLabel}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export { Legend, LegendItem }

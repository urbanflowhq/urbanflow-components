import * as React from "react"

import { cn } from "@/lib/utils"

function ZoneEuiChip({
  value,
  unit = "kWh/m²/yr",
  color,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"span">, "children" | "color"> & {
  value: React.ReactNode
  unit?: string
  color: string
}) {
  return (
    <span
      data-slot="zone-eui-chip"
      className={cn(
        "inline-flex h-5 max-w-full shrink-0 items-center rounded-md px-1.5 whitespace-nowrap text-label-xsmall text-texticons-inverse-primary",
        className
      )}
      style={{ backgroundColor: color, ...style }}
      {...props}
    >
      <span className="truncate">
        {value} {unit}
      </span>
    </span>
  )
}

export { ZoneEuiChip }

import * as React from "react"

import { cn } from "@/lib/utils"

function inkFor(color: string): "light" | "dark" {
  const hex = color.trim().replace("#", "")
  if (!/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(hex)) return "light"
  const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex
  const [r = 0, g = 0, b = 0] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return (1.05 / (luminance + 0.05)) >= ((luminance + 0.05) / 0.05) ? "light" : "dark"
}

function AgentChip({
  label,
  color,
  ink,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"span">, "children" | "color"> & {
  label: string
  color: string
  ink?: "light" | "dark"
}) {
  const tone = ink ?? inkFor(color)
  return (
    <span
      data-slot="agent-chip"
      data-ink={tone}
      className={cn(
        "inline-flex h-5 max-w-full shrink-0 items-center rounded-full px-2 whitespace-nowrap text-label-xsmall",
        tone === "light" ? "text-texticons-inverse-primary" : "text-texticons-primary",
        className
      )}
      style={{ backgroundColor: color, ...style }}
      {...props}
    >
      <span className="truncate">{label}</span>
    </span>
  )
}

export { AgentChip }

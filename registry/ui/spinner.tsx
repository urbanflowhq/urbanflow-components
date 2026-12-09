import * as React from "react"

import { cn } from "@/lib/utils"

const ringBySize = { 14: 1.75, 16: 2, 20: 2, 24: 2.5, 32: 3 } as const
const sizeClass = { 14: "size-3.5", 16: "size-4", 20: "size-5", 24: "size-6", 32: "size-8" } as const

type SpinnerSize = keyof typeof ringBySize

function Spinner({
  size = 16,
  className,
  "aria-label": ariaLabel = "Loading",
  ...props
}: Omit<React.ComponentProps<"svg">, "width" | "height"> & { size?: SpinnerSize }) {
  const stroke = (ringBySize[size] * 16) / size
  const r = 8 - stroke / 2
  return (
    <svg
      data-slot="spinner"
      role="status"
      aria-label={ariaLabel}
      viewBox="0 0 16 16"
      fill="none"
      className={cn(sizeClass[size], "shrink-0 animate-[spin_800ms_linear_infinite] motion-reduce:animate-none", className)}
      {...props}
    >
      <circle cx="8" cy="8" r={r} strokeWidth={stroke} className="stroke-background-medium" />
      <path d={`M8 ${8 - r}a${r} ${r} 0 0 1 ${r} ${r}`} strokeWidth={stroke} className="stroke-texticons-primary" />
    </svg>
  )
}

export { Spinner, type SpinnerSize }

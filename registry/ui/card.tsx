import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const cardVariants = cva(
  "flex flex-col rounded-lg bg-background-default shadow-sm inset-ring inset-ring-stroke-default outline-none transition-[background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
  {
    variants: {
      padding: {
        default: "gap-3 p-4",
        flush: "overflow-hidden",
      },
      interactive: {
        true: "cursor-pointer focus-visible:shadow-focus not-aria-disabled:hover:bg-background-light not-aria-disabled:hover:inset-ring-stroke-strong",
        false: "",
      },
      selected: {
        true: "inset-ring-stroke-selected not-aria-disabled:hover:inset-ring-stroke-selected",
        false: "",
      },
      disabled: {
        true: "cursor-not-allowed opacity-50",
        false: "",
      },
    },
    defaultVariants: { padding: "default", interactive: false, selected: false, disabled: false },
  }
)

function Card({
  padding,
  interactive,
  selected,
  disabled,
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof cardVariants>) {
  return (
    <div
      data-slot="card"
      data-selected={selected || undefined}
      aria-disabled={disabled || undefined}
      tabIndex={interactive && !disabled ? 0 : undefined}
      className={cn(cardVariants({ padding, interactive, selected, disabled }), className)}
      {...props}
    />
  )
}

export { Card, cardVariants }

"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

type SegmentedOption = { value: string; label?: React.ReactNode; icon?: React.ReactNode; ariaLabel?: string; disabled?: boolean }

function SegmentedControl({
  options,
  value,
  defaultValue,
  onValueChange,
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue" | "dir"> & {
  options: (string | SegmentedOption)[]
  size?: "default" | "compact"
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
}) {
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o))
  return (
    <ToggleGroupPrimitive.Root
      data-slot="segmented-control"
      data-size={size}
      type="single"
      {...(value === undefined ? {} : { value })}
      {...(defaultValue === undefined ? {} : { defaultValue })}
      onValueChange={(v) => v && onValueChange?.(v)}
      className={cn(
        "inline-flex rounded-md bg-background-light p-1 inset-ring inset-ring-stroke-subtle",
        size === "compact" ? "gap-0.5" : "gap-1",
        className
      )}
      {...props}
    >
      {items.map((o) => (
        <ToggleGroupPrimitive.Item
          key={o.value}
          value={o.value}
          aria-label={o.ariaLabel}
          disabled={o.disabled}
          className={cn(
            "inline-flex cursor-pointer items-center justify-center text-texticons-secondary outline-none transition-[background-color,color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] not-disabled:hover:text-texticons-primary focus-visible:shadow-focus disabled:cursor-not-allowed disabled:text-texticons-disabled data-[state=on]:bg-background-default data-[state=on]:text-texticons-primary data-[state=on]:shadow-xs data-[state=on]:inset-ring data-[state=on]:inset-ring-stroke-default [&_svg]:shrink-0",
            size === "compact"
              ? "h-6 min-w-6 gap-1 rounded-sm px-2 text-label-xsmall [&_svg]:size-3.5"
              : "h-8 min-w-8 gap-1.5 rounded-md px-3 text-label-small [&_svg]:size-4"
          )}
        >
          {o.icon}
          {o.label != null && <span>{o.label}</span>}
        </ToggleGroupPrimitive.Item>
      ))}
    </ToggleGroupPrimitive.Root>
  )
}

export { SegmentedControl, type SegmentedOption }

"use client"

import * as React from "react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"
import { ChevronDownIcon, ChevronUpIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"

function PanelSection({
  title,
  subtitle,
  help,
  action,
  collapsible = false,
  open,
  defaultOpen = true,
  onOpenChange,
  padding = "default",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  subtitle?: React.ReactNode
  help?: React.ReactNode
  action?: React.ReactNode
  collapsible?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  padding?: "default" | "flush"
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const isOpen = open ?? innerOpen
  const setOpen = (next: boolean) => {
    if (open === undefined) setInnerOpen(next)
    onOpenChange?.(next)
  }
  const heading = (
    <span className="flex min-w-0 flex-col">
      <span className="flex items-center gap-1">
        <span className="truncate text-header-xsmall text-texticons-secondary">{title}</span>
        {help}
      </span>
      {subtitle != null && <span className="text-paragraph-xsmall text-texticons-secondary">{subtitle}</span>}
    </span>
  )
  return (
    <CollapsiblePrimitive.Root
      asChild
      open={collapsible ? isOpen : true}
      onOpenChange={(next) => collapsible && setOpen(next)}
    >
      <section data-slot="panel-section" data-padding={padding} className={cn("flex flex-col gap-2", className)} {...props}>
        <div data-slot="panel-section-header" className="flex items-center gap-2 px-1">
          {collapsible ? (
            <CollapsiblePrimitive.Trigger className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-xs text-left outline-none focus-visible:shadow-focus">
              <span className="min-w-0 flex-1">{heading}</span>
              {isOpen ? (
                <ChevronUpIcon className="size-4 shrink-0 text-texticons-secondary" aria-hidden />
              ) : (
                <ChevronDownIcon className="size-4 shrink-0 text-texticons-secondary" aria-hidden />
              )}
            </CollapsiblePrimitive.Trigger>
          ) : (
            <span className="min-w-0 flex-1">{heading}</span>
          )}
          {action}
        </div>
        <CollapsiblePrimitive.Content
          data-slot="panel-section-card"
          className={cn(
            "flex flex-col overflow-hidden rounded-lg bg-background-light shadow-xs inset-ring inset-ring-stroke-default",
            padding === "default" && "gap-3 px-4 py-3"
          )}
        >
          {children}
        </CollapsiblePrimitive.Content>
      </section>
    </CollapsiblePrimitive.Root>
  )
}

export { PanelSection }

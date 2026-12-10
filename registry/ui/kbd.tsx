import * as React from "react"

import { cn } from "@/lib/utils"

function Kbd({
  context = "default",
  className,
  ...props
}: React.ComponentProps<"kbd"> & { context?: "default" | "inverse" }) {
  return (
    <kbd
      data-slot="kbd"
      data-context={context}
      className={cn(
        "inline-flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-sm px-1 font-sans text-label-xsmall",
        context === "inverse"
          ? "bg-[color-mix(in_srgb,var(--color-background-default)_15%,transparent)] text-texticons-inverse-primary inset-ring inset-ring-[color-mix(in_srgb,var(--color-background-default)_25%,transparent)]"
          : "bg-background-light text-texticons-secondary inset-ring inset-ring-stroke-default",
        className
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return <span data-slot="kbd-group" className={cn("inline-flex items-center gap-0.5", className)} {...props} />
}

export { Kbd, KbdGroup }

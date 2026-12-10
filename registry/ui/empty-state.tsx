import * as React from "react"

import { cn } from "@/lib/utils"

function EmptyState({
  icon,
  title,
  description,
  action,
  size = "panel",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  size?: "panel" | "page"
}) {
  const page = size === "page"
  return (
    <div
      data-slot="empty-state"
      data-size={size}
      className={cn("flex flex-col items-center justify-center px-4 py-8 text-center", page ? "gap-3" : "gap-2", className)}
      {...props}
    >
      {icon != null && (
        <span aria-hidden className={cn("flex text-texticons-secondary", page ? "[&_svg]:size-8" : "[&_svg]:size-5")}>
          {icon}
        </span>
      )}
      <p className={cn("text-texticons-primary", page ? "text-header-small" : "text-label-small")}>{title}</p>
      {description != null && (
        <p className={cn("max-w-prose text-texticons-secondary", page ? "text-paragraph-small" : "text-paragraph-xsmall")}>
          {description}
        </p>
      )}
      {action}
    </div>
  )
}

export { EmptyState }

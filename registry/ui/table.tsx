import * as React from "react"
import { ChevronDownIcon, ChevronUpIcon, RadioCheckedIcon, RadioUncheckedIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"

function Table({ className, ...props }: React.ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="w-full overflow-x-auto">
      <table data-slot="table" className={cn("w-full border-collapse text-left", className)} {...props} />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return <thead data-slot="table-header" className={className} {...props} />
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return <tbody data-slot="table-body" className={className} {...props} />
}

function TableRow({
  selected = false,
  highlighted = false,
  total = false,
  interactive = false,
  className,
  ...props
}: React.ComponentProps<"tr"> & {
  selected?: boolean
  highlighted?: boolean
  total?: boolean
  interactive?: boolean
}) {
  return (
    <tr
      data-slot="table-row"
      data-selected={selected || undefined}
      data-highlighted={highlighted || undefined}
      data-total={total || undefined}
      aria-selected={interactive ? selected : undefined}
      className={cn(
        "group/row bg-background-default transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        selected ? "bg-info-xxxlight" : highlighted ? "bg-background-medium" : interactive && "cursor-pointer hover:bg-background-light",
        total && "[&>td]:border-t [&>td]:border-t-stroke-strong [&>td]:text-label-small",
        className
      )}
      {...props}
    />
  )
}

function TableHead({
  align = "left",
  sort,
  onSort,
  className,
  children,
  ...props
}: React.ComponentProps<"th"> & {
  align?: "left" | "right"
  sort?: "none" | "ascending" | "descending"
  onSort?: () => void
}) {
  const sortable = sort != null
  const content = (
    <>
      <span>{children}</span>
      {sortable && sort !== "none" && (sort === "ascending" ? <ChevronUpIcon aria-hidden className="size-4" /> : <ChevronDownIcon aria-hidden className="size-4" />)}
    </>
  )
  return (
    <th
      data-slot="table-head"
      scope="col"
      aria-sort={sortable ? sort : undefined}
      className={cn(
        "h-9 border-b border-stroke-default bg-background-light px-3 text-label-xsmall font-[inherit] text-texticons-secondary",
        align === "right" && "text-right",
        className
      )}
      {...props}
    >
      {sortable && onSort ? (
        <button
          type="button"
          onClick={onSort}
          className={cn(
            "inline-flex cursor-pointer items-center gap-1 rounded-xs outline-none hover:text-texticons-primary focus-visible:shadow-focus",
            align === "right" && "flex-row-reverse"
          )}
        >
          {content}
        </button>
      ) : (
        <span className={cn("inline-flex items-center gap-1", align === "right" && "flex-row-reverse")}>{content}</span>
      )}
    </th>
  )
}

function TableCell({
  type = "text",
  className,
  ...props
}: React.ComponentProps<"td"> & { type?: "text" | "number" }) {
  return (
    <td
      data-slot="table-cell"
      data-type={type}
      className={cn(
        "h-9 max-w-0 truncate border-b border-stroke-subtle px-3 text-texticons-primary",
        type === "number" ? "text-right font-mono text-metric-xsmall" : "text-paragraph-small",
        className
      )}
      {...props}
    />
  )
}

function TableSelectCell({
  selected,
  label,
  className,
  ...props
}: Omit<React.ComponentProps<"td">, "children"> & { selected: boolean; label: string }) {
  const Icon = selected ? RadioCheckedIcon : RadioUncheckedIcon
  return (
    <td data-slot="table-select-cell" className={cn("h-9 w-10 border-b border-stroke-subtle px-3", className)} {...props}>
      <span role="radio" aria-checked={selected} aria-label={label} className="flex">
        <Icon aria-hidden className="size-5 text-texticons-primary" />
      </span>
    </td>
  )
}

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableSelectCell }

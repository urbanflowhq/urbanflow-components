import * as React from "react"
import { DownloadIcon, FileIcon, TrashIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Avatar } from "@/registry/ui/avatar"
import { IconButton } from "@/registry/ui/icon-button"

function ReportFileTypeTile({
  format,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { format: "pdf" | "docx" }) {
  const pdf = format === "pdf"
  return (
    <span
      data-slot="report-file-type"
      data-format={format}
      className={cn(
        "flex size-11 shrink-0 flex-col items-center justify-center rounded-md text-label-xsmall",
        pdf ? "bg-background-critical text-critical-primary" : "bg-background-info text-info-primary",
        className
      )}
      {...props}
    >
      <FileIcon aria-hidden className="size-4" />
      {pdf ? "PDF" : "DOCX"}
    </span>
  )
}

function ReportRow({
  format,
  title,
  template,
  author,
  updated,
  selected = false,
  onOpen,
  onDownload,
  onDelete,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  format: "pdf" | "docx"
  title: React.ReactNode
  template?: React.ReactNode
  author?: string
  updated?: React.ReactNode
  selected?: boolean
  onOpen?: () => void
  onDownload?: () => void
  onDelete?: () => void
}) {
  return (
    <div
      data-slot="report-row"
      data-selected={selected || undefined}
      className={cn(
        "relative grid grid-cols-[minmax(0,2.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] items-center gap-6 rounded-md px-4 py-3 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]",
        selected ? "bg-background-medium" : "hover:bg-background-light",
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <ReportFileTypeTile format={format} />
        {onOpen ? (
          <button
            type="button"
            onClick={onOpen}
            className="truncate text-left text-label-small text-texticons-primary outline-none after:absolute after:inset-0 after:rounded-md focus-visible:after:shadow-focus"
          >
            {title}
          </button>
        ) : (
          <span className="truncate text-label-small text-texticons-primary">{title}</span>
        )}
      </div>
      <span className="truncate text-paragraph-xsmall text-texticons-secondary">{template}</span>
      <span className="flex min-w-0 items-center gap-2">
        {author && <Avatar name={author} size="S" />}
        <span className="truncate text-paragraph-xsmall text-texticons-primary">{author}</span>
      </span>
      <span className="truncate text-paragraph-xsmall text-texticons-secondary">{updated}</span>
      <span className="relative flex gap-1">
        {onDownload && (
          <IconButton label="Download" variant="tertiary" onClick={onDownload}>
            <DownloadIcon />
          </IconButton>
        )}
        {onDelete && (
          <IconButton label="Delete" variant="tertiary" onClick={onDelete}>
            <TrashIcon />
          </IconButton>
        )}
      </span>
    </div>
  )
}

function ReportContentsItem({
  level = 1,
  current = false,
  className,
  ...props
}: React.ComponentProps<"button"> & { level?: 1 | 2; current?: boolean }) {
  return (
    <button
      type="button"
      data-slot="report-contents-item"
      aria-current={current ? "location" : undefined}
      className={cn(
        "flex w-full cursor-pointer items-center truncate rounded-md py-2 pr-3 text-left outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:shadow-focus",
        level === 2 ? "pl-6" : "pl-3",
        current
          ? "bg-background-medium text-label-small text-texticons-primary"
          : cn("text-paragraph-small hover:bg-background-light", level === 2 ? "text-texticons-secondary" : "text-texticons-primary"),
        className
      )}
      {...props}
    />
  )
}

export { ReportFileTypeTile, ReportRow, ReportContentsItem }

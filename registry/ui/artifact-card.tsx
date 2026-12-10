import * as React from "react"
import { PhotoIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"

type ArtifactPreview =
  | { type: "page"; src?: string }
  | { type: "image"; src?: string; alt?: string }
  | { type: "text"; text: string }
  | { type: "none"; notice: React.ReactNode }

function PreviewArea({ preview }: { preview: ArtifactPreview }) {
  if (preview.type === "text") {
    return (
      <pre className="h-full overflow-hidden px-3 py-2 font-mono text-chart-query whitespace-pre text-texticons-primary">{preview.text}</pre>
    )
  }
  if (preview.type === "none") {
    return <p className="flex h-full items-center justify-center px-6 text-center text-paragraph-small text-texticons-secondary">{preview.notice}</p>
  }
  if (preview.src) {
    return (
      <img
        src={preview.src}
        alt={preview.type === "image" ? (preview.alt ?? "") : ""}
        className={cn("h-full w-full", preview.type === "page" ? "object-cover object-top px-[18%] pt-4" : "object-contain")}
      />
    )
  }
  if (preview.type === "image") {
    return (
      <span className="flex h-full items-center justify-center text-texticons-placeholder">
        <PhotoIcon aria-hidden className="size-8" />
      </span>
    )
  }
  return (
    <div aria-hidden className="mx-auto mt-4 flex h-full w-3/5 flex-col gap-2 bg-background-default p-4 shadow-xs">
      <span className="h-2 w-3/5 rounded-xs bg-neutral-90" />
      {[100, 100, 85, 100, 64].map((w, i) => (
        <span key={i} className="h-1 rounded-xs bg-background-medium" style={{ width: `${w}%` }} />
      ))}
    </div>
  )
}

function ArtifactCard({
  title,
  path,
  preview,
  onOpen,
  openLabel = "Open",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode
  path?: React.ReactNode
  preview: ArtifactPreview
  onOpen?: () => void
  openLabel?: React.ReactNode
}) {
  return (
    <div
      data-slot="artifact-card"
      data-preview={preview.type}
      className={cn(
        "flex w-full max-w-[360px] flex-col overflow-hidden rounded-lg bg-background-default shadow-sm inset-ring inset-ring-stroke-default",
        className
      )}
      {...props}
    >
      <div data-slot="artifact-preview" className="h-44 overflow-hidden border-b border-stroke-default bg-background-light">
        <PreviewArea preview={preview} />
      </div>
      <div className="flex items-center gap-3 p-3">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-label-small text-texticons-primary">{title}</span>
          {path != null && <span className="truncate text-paragraph-xsmall text-texticons-secondary">{path}</span>}
        </div>
        {onOpen && (
          <Button variant="secondary" size="micro" onClick={onOpen}>
            {openLabel}
          </Button>
        )}
      </div>
    </div>
  )
}

export { ArtifactCard, type ArtifactPreview }

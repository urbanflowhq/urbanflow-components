import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const chipVariants = cva(
  "inline-flex h-5 max-w-full shrink-0 items-center gap-1 rounded-md px-1.5 whitespace-nowrap text-label-xsmall text-texticons-primary outline-none [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 [&_svg]:text-texticons-secondary",
  {
    variants: {
      background: {
        white: "bg-background-default inset-ring inset-ring-stroke-default",
        grey: "bg-background-light",
      },
      interactive: {
        true: "cursor-pointer transition-[background-color,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-45",
        false: "",
      },
    },
    compoundVariants: [
      { background: "white", interactive: true, className: "not-disabled:hover:bg-background-light not-disabled:hover:inset-ring-stroke-strong" },
      { background: "grey", interactive: true, className: "not-disabled:hover:bg-background-medium" },
    ],
    defaultVariants: { background: "white", interactive: false },
  }
)

type ChipOwnProps = Omit<VariantProps<typeof chipVariants>, "interactive"> & {
  label: string
  icon?: React.ReactNode
  showLabel?: boolean
}

function ChipContent({ label, icon, showLabel = true }: Pick<ChipOwnProps, "label" | "icon" | "showLabel">) {
  return (
    <>
      {icon}
      <span className={showLabel ? "truncate" : "sr-only"}>{label}</span>
    </>
  )
}

function Chip({
  label,
  icon,
  showLabel = true,
  background,
  className,
  title,
  ...props
}: ChipOwnProps & Omit<React.ComponentProps<"span">, "children">) {
  return (
    <span
      data-slot="chip"
      title={title ?? (showLabel ? undefined : label)}
      className={cn(chipVariants({ background, interactive: false }), className)}
      {...props}
    >
      <ChipContent label={label} icon={icon} showLabel={showLabel} />
    </span>
  )
}

function ChipButton({
  label,
  icon,
  showLabel = true,
  background,
  className,
  title,
  type = "button",
  ...props
}: ChipOwnProps & Omit<React.ComponentProps<"button">, "children">) {
  return (
    <button
      data-slot="chip"
      type={type}
      title={title ?? (showLabel ? undefined : label)}
      className={cn(chipVariants({ background, interactive: true }), className)}
      {...props}
    >
      <ChipContent label={label} icon={icon} showLabel={showLabel} />
    </button>
  )
}

export { Chip, ChipButton, chipVariants }

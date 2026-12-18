"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Slider({
  "aria-label": label,
  "aria-labelledby": labelledBy,
  className,
  value,
  defaultValue,
  min = 0,
  max = 100,
  formatValue = (v: number) => String(v),
  showValueFlag = true,
  onValueChange,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  formatValue?: (value: number) => string
  showValueFlag?: boolean
}) {
  const [inner, setInner] = React.useState<number[]>(value ?? defaultValue ?? [min])
  const values = value ?? inner
  const thumbLabelId = React.useId()
  const thumbLabels = values.length === 2
    ? ["Minimum", "Maximum"]
    : values.map((_, index) => `Value ${index + 1} of ${values.length}`)
  const labelledRange = labelledBy && values.length > 1
  const [dragging, setDragging] = React.useState(false)
  React.useEffect(() => {
    if (!dragging) return
    const stop = () => setDragging(false)
    window.addEventListener("pointerup", stop)
    window.addEventListener("pointercancel", stop)
    return () => {
      window.removeEventListener("pointerup", stop)
      window.removeEventListener("pointercancel", stop)
    }
  }, [dragging])
  const flag = values.length > 1 ? values.map(formatValue).join(" – ") : formatValue(values[0] ?? min)
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      data-dragging={dragging || undefined}
      min={min}
      max={max}
      {...(value === undefined ? {} : { value })}
      {...(defaultValue === undefined ? {} : { defaultValue })}
      onValueChange={(v) => {
        if (value === undefined) setInner(v)
        onValueChange?.(v)
      }}
      onPointerDown={() => setDragging(true)}
      className={cn(
        "relative flex h-5 w-full touch-none items-center select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track data-slot="slider-track" className="relative h-1 grow rounded-full bg-stroke-strong">
        <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full" />
      </SliderPrimitive.Track>
      {values.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          data-slot="slider-thumb"
          {...(label ? { "aria-label": values.length > 1 ? `${label} ${thumbLabels[i]}` : label } : {})}
          aria-labelledby={labelledRange ? `${labelledBy} ${thumbLabelId}-${i}` : labelledBy}
          className="group/thumb relative block size-4 cursor-grab rounded-full border-2 border-background-default bg-background-inverse shadow-xs outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-background-inverse-secondary focus-visible:shadow-focus active:cursor-grabbing active:bg-background-inverse-secondary data-[disabled]:cursor-not-allowed"
        >
          {labelledRange && <span id={`${thumbLabelId}-${i}`} className="sr-only">{thumbLabels[i]}</span>}
          {showValueFlag && dragging && i === values.length - 1 && (
            <span
              data-slot="slider-value-flag"
              className="pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 rounded-md bg-background-inverse px-2 py-1 whitespace-nowrap text-label-xsmall text-texticons-inverse-primary"
            >
              {flag}
            </span>
          )}
        </SliderPrimitive.Thumb>
      ))}
    </SliderPrimitive.Root>
  )
}

function SliderField({
  label,
  valueLabel,
  labelPosition = "top",
  className,
  ...props
}: React.ComponentProps<typeof Slider> & {
  label: React.ReactNode
  valueLabel?: React.ReactNode
  labelPosition?: "top" | "left"
}) {
  const id = React.useId()
  if (labelPosition === "left") {
    return (
      <div data-slot="slider-field" className={cn("flex items-center gap-2", className)}>
        <span id={id} className="w-8 shrink-0 text-paragraph-xsmall text-texticons-secondary">{label}</span>
        <Slider aria-labelledby={id} className="flex-1" {...props} />
        {valueLabel != null && <span className="w-10 shrink-0 text-right text-paragraph-xsmall text-texticons-secondary">{valueLabel}</span>}
      </div>
    )
  }
  return (
    <div data-slot="slider-field" className={cn("flex flex-col gap-1", className)}>
      <span className="flex items-baseline gap-1">
        <span id={id} className="text-label-xsmall text-texticons-secondary">{label}</span>
        {valueLabel != null && <span className="text-paragraph-xsmall text-texticons-secondary">{valueLabel}</span>}
      </span>
      <Slider aria-labelledby={id} {...props} />
    </div>
  )
}

export { Slider, SliderField }

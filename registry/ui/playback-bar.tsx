"use client"

import * as React from "react"
import { PauseIcon, RunIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { IconButton } from "@/registry/ui/icon-button"
import { SegmentedControl } from "@/registry/ui/segmented-control"
import { SliderField } from "@/registry/ui/slider"

function PlaybackBar({
  time,
  sunPosition,
  day,
  onDayChange,
  minute,
  onMinuteChange,
  dayLabel,
  timeLabel,
  playing,
  onPlayingChange,
  span = "day",
  onSpanChange,
  speed = "1",
  onSpeedChange,
  help = "Sunrise to sunset on the chosen day, every 15 minutes.",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onChange"> & {
  time: React.ReactNode
  sunPosition?: React.ReactNode
  day: number
  onDayChange: (day: number) => void
  minute: number
  onMinuteChange: (minute: number) => void
  dayLabel?: React.ReactNode
  timeLabel?: React.ReactNode
  playing: boolean
  onPlayingChange: (playing: boolean) => void
  span?: "day" | "year"
  onSpanChange?: (span: "day" | "year") => void
  speed?: "1" | "2" | "4"
  onSpeedChange?: (speed: "1" | "2" | "4") => void
  help?: React.ReactNode
}) {
  return (
    <div data-slot="playback-bar" data-playing={playing || undefined} className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex flex-col gap-0.5">
        <span className="font-mono text-chart-query text-texticons-primary">{time}</span>
        {sunPosition != null && <span className="text-paragraph-xsmall text-texticons-secondary">{sunPosition}</span>}
      </div>
      <SliderField
        label="Day"
        labelPosition="left"
        valueLabel={dayLabel}
        min={1}
        max={365}
        value={[day]}
        onValueChange={([v]) => v != null && onDayChange(v)}
        showValueFlag={false}
      />
      <SliderField
        label="Time"
        labelPosition="left"
        valueLabel={timeLabel}
        min={0}
        max={1439}
        step={15}
        value={[minute]}
        onValueChange={([v]) => v != null && onMinuteChange(v)}
        showValueFlag={false}
      />
      <div className="flex items-center gap-2">
        <IconButton
          label={playing ? "Pause" : "Play"}
          variant="primary"
          size="micro"
          className="rounded-full"
          onClick={() => onPlayingChange(!playing)}
        >
          {playing ? <PauseIcon /> : <RunIcon />}
        </IconButton>
        <SegmentedControl
          size="compact"
          aria-label="Play through"
          options={[
            { value: "day", label: "Day" },
            { value: "year", label: "Year" },
          ]}
          value={span}
          onValueChange={(v) => onSpanChange?.(v as "day" | "year")}
        />
        <SegmentedControl
          size="compact"
          aria-label="Speed"
          options={[
            { value: "1", label: "1×" },
            { value: "2", label: "2×" },
            { value: "4", label: "4×" },
          ]}
          value={speed}
          onValueChange={(v) => onSpeedChange?.(v as "1" | "2" | "4")}
        />
      </div>
      {help != null && <p className="text-paragraph-xsmall text-texticons-secondary">{help}</p>}
    </div>
  )
}

export { PlaybackBar }

import * as React from "react"

import { cn } from "@/lib/utils"

function SendButton({
  stop = false,
  label = stop ? "Stop" : "Send",
  type = "submit",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & { label?: string; stop?: boolean }) {
  return (
    <button
      type={type}
      data-slot="send-button"
      data-state={stop ? "stop" : "send"}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-background-inverse outline-none transition-colors duration-150 hover:text-background-inverse-secondary focus-visible:bg-background-default focus-visible:shadow-focus disabled:cursor-not-allowed disabled:text-neutral-20",
        className
      )}
      {...props}
    >
      {stop ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="12" cy="12" r="12" fill="currentColor" />
          <rect x="8" y="8" width="8" height="8" rx="1.5" className="fill-background-default" />
        </svg>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 0C9.627 0 7.307.704 5.333 2.022A12 12 0 0 0 .913 7.408 12 12 0 0 0 .231 14.34a12 12 0 0 0 3.284 6.145 12 12 0 0 0 6.144 3.284 12 12 0 0 0 6.933-.683 12 12 0 0 0 5.386-4.42A12 12 0 0 0 24 12 12.013 12.013 0 0 0 12 0Zm4.345 11.73a.923.923 0 0 1-1.306 0l-2.116-2.117v7.002a.923.923 0 0 1-1.846 0V9.613L8.961 11.73a.923.923 0 1 1-1.306-1.306l3.692-3.692a.923.923 0 0 1 1.306 0l3.692 3.692a.923.923 0 0 1 0 1.306Z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  )
}

export { SendButton }

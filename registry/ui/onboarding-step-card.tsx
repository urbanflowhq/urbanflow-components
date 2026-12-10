import * as React from "react"
import { CloseIcon } from "@urbanflow/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/registry/ui/button"
import { IconButton } from "@/registry/ui/icon-button"

function OnboardingStepCard({
  title,
  description,
  step,
  onClose,
  onBack,
  onContinue,
  backLabel = "Back",
  continueLabel = "Continue",
  continueDisabled = false,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode
  description?: React.ReactNode
  step?: React.ReactNode
  onClose?: () => void
  onBack?: () => void
  onContinue?: () => void
  backLabel?: React.ReactNode
  continueLabel?: React.ReactNode
  continueDisabled?: boolean
}) {
  const titleId = React.useId()
  return (
    <section
      data-slot="onboarding-step-card"
      aria-labelledby={titleId}
      className={cn(
        "flex w-[360px] max-w-full flex-col overflow-hidden rounded-lg bg-background-default shadow-md inset-ring inset-ring-stroke-subtle",
        className
      )}
      {...props}
    >
      <header className="flex items-center justify-between gap-2 border-b border-stroke-default bg-background-light px-4 py-3">
        <h2 id={titleId} className="text-label-small text-texticons-emphasis">
          {title}
        </h2>
        {onClose && (
          <IconButton label="Close" variant="tertiary" size="micro" onClick={onClose} className="-my-1">
            <CloseIcon />
          </IconButton>
        )}
      </header>
      <div className="flex flex-col gap-3 p-4">
        {description != null && <p className="text-paragraph-xsmall text-texticons-secondary">{description}</p>}
        {children}
      </div>
      <footer className="flex items-center gap-2 border-t border-stroke-subtle px-4 py-3">
        {step != null && <span className="text-paragraph-xsmall text-texticons-secondary">{step}</span>}
        <span className="flex-1" />
        {onBack && (
          <Button variant="secondary" onClick={onBack}>
            {backLabel}
          </Button>
        )}
        {onContinue && (
          <Button variant="primary" onClick={onContinue} disabled={continueDisabled}>
            {continueLabel}
          </Button>
        )}
      </footer>
    </section>
  )
}

export { OnboardingStepCard }

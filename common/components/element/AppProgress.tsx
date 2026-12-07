"use client"

import * as React from "react"
import { useTranslations } from "next-intl"

import { Progress } from "@/common/components/basic/progress"
import { cn } from "@/common/lib/utils"

type AppProgressVariant =
  "default" | "success" | "warning" | "destructive" | "auto"

type AppProgressSize = "sm" | "md" | "lg"

type AppProgressProps = Omit<
  React.ComponentPropsWithoutRef<typeof Progress>,
  "value" | "max"
> & {
  label?: React.ReactNode
  description?: React.ReactNode
  showValue?: boolean
  variant?: AppProgressVariant
  size?: AppProgressSize
  value?: number
  max?: number
  formatValue?: (
    percent: number,
    context: { value?: number; max?: number }
  ) => React.ReactNode
}

const sizeClasses: Record<AppProgressSize, string> = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
}

const indicatorVariantClasses: Record<
  Exclude<AppProgressVariant, "auto">,
  string
> = {
  default: "[&_[data-slot=progress-indicator]]:bg-primary",
  success: "[&_[data-slot=progress-indicator]]:bg-success",
  warning: "[&_[data-slot=progress-indicator]]:bg-warning",
  destructive: "[&_[data-slot=progress-indicator]]:bg-destructive",
}

function clampPercent(value: number) {
  return Math.min(Math.max(value, 0), 100)
}

function getAutoVariant(percent: number): Exclude<AppProgressVariant, "auto"> {
  if (percent === 100) return "success"
  if (percent >= 90) return "destructive"
  if (percent >= 70) return "warning"
  return "default"
}

const AppProgress = React.forwardRef<
  React.ElementRef<typeof Progress>,
  AppProgressProps
>(
  (
    {
      "aria-label": ariaLabel,
      className,
      description,
      formatValue,
      label,
      max,
      showValue = false,
      size = "md",
      value,
      variant = "default",
      ...props
    },
    ref
  ) => {
    const t = useTranslations("Common.progress")
    const percent =
      value == null
        ? undefined
        : clampPercent(max == null ? value : max > 0 ? (value / max) * 100 : 0)
    const resolvedVariant =
      variant === "auto" ? getAutoVariant(percent ?? 0) : variant
    const fallbackAriaLabel =
      typeof label === "string" || typeof label === "number"
        ? String(label)
        : t("ariaLabel")
    const valueContent =
      showValue && percent != null
        ? (formatValue?.(percent, { value, max }) ??
          t("percent", { value: Math.round(percent) }))
        : null
    const hasDetails = label != null || showValue || description != null

    const progress = (
      <Progress
        ref={ref}
        aria-label={ariaLabel ?? fallbackAriaLabel}
        className={cn(
          sizeClasses[size],
          indicatorVariantClasses[resolvedVariant],
          className
        )}
        value={percent}
        {...props}
      />
    )

    if (!hasDetails) return progress

    return (
      <div className="grid gap-2">
        {(label != null || showValue) && (
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium">{label}</span>
            {valueContent != null && (
              <span className="text-muted-foreground">{valueContent}</span>
            )}
          </div>
        )}
        {progress}
        {description != null && (
          <div className="text-sm text-muted-foreground">{description}</div>
        )}
      </div>
    )
  }
)

AppProgress.displayName = "AppProgress"

export type { AppProgressProps, AppProgressSize, AppProgressVariant }
export { AppProgress }
export default AppProgress

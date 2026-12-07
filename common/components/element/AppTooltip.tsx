"use client"

import type { ReactElement, ReactNode } from "react"
import { useLocale } from "next-intl"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/common/components/basic/tooltip"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"

type AppTooltipProps = {
  content: ReactNode
  children: ReactElement
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  delayDuration?: number
  className?: string
  asChild?: boolean
}

function AppTooltip({
  content,
  children,
  side = "top",
  align = "center",
  delayDuration,
  className,
  asChild = true,
}: AppTooltipProps) {
  const locale = useLocale()
  const direction = getDirection(locale)
  const childProps = children.props as {
    disabled?: boolean
    "aria-disabled"?: boolean | "true"
  }
  const isDisabled = Boolean(
    childProps.disabled ||
    childProps["aria-disabled"] === true ||
    childProps["aria-disabled"] === "true"
  )
  const trigger = isDisabled ? (
    <span
      className="inline-flex cursor-not-allowed"
      tabIndex={0}
      aria-disabled="true"
    >
      {children}
    </span>
  ) : (
    children
  )

  return (
    <Tooltip delayDuration={delayDuration}>
      <TooltipTrigger asChild={isDisabled || asChild}>{trigger}</TooltipTrigger>
      <TooltipContent
        side={side}
        align={align}
        dir={direction}
        className={cn("text-start", className)}
      >
        {content}
      </TooltipContent>
    </Tooltip>
  )
}

export { AppTooltip }

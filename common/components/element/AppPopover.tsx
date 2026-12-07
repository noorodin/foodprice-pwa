"use client"

import type { ReactElement, ReactNode } from "react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/common/components/basic/popover"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"
import { useLocale } from "next-intl"

type AppPopoverProps = {
  trigger: ReactElement
  children: ReactNode
  align?: "start" | "center" | "end"
  className?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function AppPopover({
  trigger,
  children,
  align = "end",
  className,
  open,
  onOpenChange,
}: AppPopoverProps) {
  const locale = useLocale()

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent
        dir={getDirection(locale)}
        align={align}
        className={cn("text-start", className)}
      >
        {children}
      </PopoverContent>
    </Popover>
  )
}

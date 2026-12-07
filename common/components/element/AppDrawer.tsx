"use client"

import { isValidElement, type ReactNode } from "react"
import { XIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/common/components/basic/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/common/components/basic/drawer"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"

type AppDrawerSide = "top" | "bottom" | "left" | "right" | "start" | "end"

type AppDrawerProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  trigger?: ReactNode
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  footer?: ReactNode
  side?: AppDrawerSide
  className?: string
  showCloseButton?: boolean
}

function resolveDirection(side: AppDrawerSide, direction: "rtl" | "ltr") {
  if (side === "start") return direction === "rtl" ? "right" : "left"
  if (side === "end") return direction === "rtl" ? "left" : "right"
  return side
}

function AppDrawer({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  footer,
  side = "bottom",
  className,
  showCloseButton = true,
}: AppDrawerProps) {
  const locale = useLocale()
  const t = useTranslations("Drawer")
  const direction = getDirection(locale)

  return (
    <Drawer
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      direction={resolveDirection(side, direction)}
    >
      {trigger &&
        (isValidElement(trigger) ? (
          <DrawerTrigger asChild>{trigger}</DrawerTrigger>
        ) : (
          <DrawerTrigger>{trigger}</DrawerTrigger>
        ))}
      <DrawerContent
        dir={direction}
        className={cn("max-h-[calc(100dvh-2rem)]", className)}
      >
        <DrawerHeader className={cn("text-start", showCloseButton && "pe-12")}>
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        <div className="flex-1 overflow-auto px-4 pb-4">{children}</div>
        {footer && <DrawerFooter className="text-start">{footer}</DrawerFooter>}
        {showCloseButton && (
          <DrawerClose asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute inset-e-2 top-2"
              aria-label={t("close")}
            >
              <XIcon aria-hidden="true" />
            </Button>
          </DrawerClose>
        )}
      </DrawerContent>
    </Drawer>
  )
}

export type { AppDrawerProps, AppDrawerSide }
export { AppDrawer }
export default AppDrawer

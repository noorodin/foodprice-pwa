"use client"

import { isValidElement, type ReactNode } from "react"
import { XIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import { Button } from "@/common/components/basic/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/common/components/basic/dialog"
import { cn } from "@/common/lib/utils"

const dialogSizeClasses = {
  sm: "max-w-sm sm:max-w-sm",
  md: "max-w-lg sm:max-w-lg",
  lg: "max-w-2xl sm:max-w-2xl",
  xl: "max-w-4xl sm:max-w-4xl",
  full: "max-w-[95vw] sm:max-w-5xl",
} as const

type AppDialogSize = keyof typeof dialogSizeClasses

export interface AppDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: ReactNode
  description?: ReactNode
  children: ReactNode
  footer?: ReactNode
  trigger?: ReactNode
  className?: string
  size?: AppDialogSize
  showCloseButton?: boolean
}

function AppDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  trigger,
  className,
  size = "md",
  showCloseButton = true,
}: AppDialogProps) {
  const t = useTranslations("Dialog")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger &&
        (isValidElement(trigger) ? (
          <DialogTrigger asChild>{trigger}</DialogTrigger>
        ) : (
          <DialogTrigger>{trigger}</DialogTrigger>
        ))}
      <DialogContent
        className={cn(
          "flex max-h-[calc(100dvh-2rem)] flex-col gap-5 overflow-hidden p-6",
          dialogSizeClasses[size],
          className
        )}
        showCloseButton={false}
      >
        {(title || description) && (
          <DialogHeader className="text-start">
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
        )}
        <div className="-m-1 overflow-auto p-1">{children}</div>
        {footer && <DialogFooter className="text-start">{footer}</DialogFooter>}
        {showCloseButton && (
          <DialogClose asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="absolute inset-e-6 top-6"
              aria-label={t("close")}
            >
              <XIcon className="size-5" />
            </Button>
          </DialogClose>
        )}
      </DialogContent>
    </Dialog>
  )
}

export type { AppDialogSize }
export { AppDialog }
export {
  AppDialogActionFooter,
  type AppDialogActionFooterProps,
} from "./AppDialogActionFooter"
export default AppDialog

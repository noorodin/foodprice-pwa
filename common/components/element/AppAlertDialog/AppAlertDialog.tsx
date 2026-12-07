"use client"

import {
  isValidElement,
  type MouseEvent,
  type ReactNode,
  useState,
} from "react"
import { TrashIcon, TriangleAlertIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/common/components/basic/alert-dialog"
import { Button } from "@/common/components/basic/button"
import { Spinner } from "@/common/components/basic/spinner"
import { cn } from "@/common/lib/utils"

type AppAlertDialogVariant = "default" | "destructive" | "warning"

export interface AppAlertDialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  confirmText?: string
  cancelText?: string
  variant?: AppAlertDialogVariant
  onConfirm: () => void | Promise<void>
  onCancel?: () => void
  trigger?: ReactNode
}

const confirmButtonClasses: Record<AppAlertDialogVariant, string> = {
  default: "",
  destructive: "",
  warning: "bg-warning text-warning-foreground hover:bg-warning/90",
}

const iconContainerClasses: Record<AppAlertDialogVariant, string> = {
  default: "bg-primary/10 text-primary",
  destructive: "bg-destructive/10 text-destructive",
  warning: "bg-warning-muted text-warning",
}

function AppAlertDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText,
  cancelText,
  variant = "default",
  onConfirm,
  onCancel,
  trigger,
}: AppAlertDialogProps) {
  const t = useTranslations("AlertDialog")
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)
  const resolvedOpen = open ?? uncontrolledOpen
  const Icon = variant === "destructive" ? TrashIcon : TriangleAlertIcon
  const resolvedConfirmText = confirmText ?? t("confirm")
  const resolvedCancelText = cancelText ?? t("cancel")

  const handleOpenChange = (nextOpen: boolean) => {
    if (isConfirming) return

    if (open === undefined) setUncontrolledOpen(nextOpen)
    onOpenChange?.(nextOpen)
  }

  const handleConfirm = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    if (isConfirming) return

    setIsConfirming(true)
    try {
      await onConfirm()
      handleOpenChange(false)
    } finally {
      setIsConfirming(false)
    }
  }

  const handleCancel = () => {
    if (isConfirming) return
    onCancel?.()
  }

  return (
    <AlertDialog open={resolvedOpen} onOpenChange={handleOpenChange}>
      {trigger &&
        (isValidElement(trigger) ? (
          <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
        ) : (
          <AlertDialogTrigger>{trigger}</AlertDialogTrigger>
        ))}
      <AlertDialogContent className="gap-3 p-4 text-center">
        <AlertDialogHeader className="items-center gap-3 text-center">
          <div
            aria-hidden="true"
            className={cn(
              "flex size-10 items-center justify-center rounded-md",
              iconContainerClasses[variant]
            )}
          >
            <Icon className="size-5" />
          </div>
          <AlertDialogTitle className="text-lg">{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription className="max-w-sm text-center">
              {description}
            </AlertDialogDescription>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter className="grid grid-cols-2 gap-2 border-t pt-3">
          <AlertDialogCancel asChild>
            <Button
              disabled={isConfirming}
              onClick={handleCancel}
              variant="outline"
              className="w-full"
            >
              {resolvedCancelText}
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button
              disabled={isConfirming}
              onClick={handleConfirm}
              variant={variant === "destructive" ? "destructive" : "default"}
              className={cn("w-full", confirmButtonClasses[variant])}
            >
              {isConfirming && <Spinner data-icon="inline-start" />}
              {resolvedConfirmText}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export type { AppAlertDialogVariant }
export { AppAlertDialog }
export default AppAlertDialog

"use client"

import { type ComponentProps, type ReactNode } from "react"
import { useTranslations } from "next-intl"

import { cn } from "@/common/lib/utils"
import AppButton from "./AppButton"

export interface AppDialogActionFooterProps {
  onCancel?: () => void
  onConfirm?: () => void
  cancelText?: string
  confirmText?: string
  isLoading?: boolean
  isConfirmDisabled?: boolean
  confirmVariant?: ComponentProps<typeof AppButton>["variant"]
  confirmType?: "button" | "submit"
  extraActions?: ReactNode
  className?: string
}

function AppDialogActionFooter({
  onCancel,
  onConfirm,
  cancelText,
  confirmText,
  isLoading = false,
  isConfirmDisabled = false,
  confirmVariant = "default",
  confirmType = "button",
  extraActions,
  className,
}: AppDialogActionFooterProps) {
  const t = useTranslations("Common")

  return (
    <div className={cn("flex items-center justify-end gap-2", className)}>
      {extraActions && (
        <div className="me-auto flex items-center">{extraActions}</div>
      )}
      {onCancel && (
        <AppButton variant="outline" disabled={isLoading} onClick={onCancel}>
          {cancelText ?? t("cancel")}
        </AppButton>
      )}
      <AppButton
        type={confirmType}
        variant={confirmVariant}
        loading={isLoading}
        disabled={isConfirmDisabled}
        onClick={onConfirm}
      >
        {confirmText ?? t("confirm")}
      </AppButton>
    </div>
  )
}

export { AppDialogActionFooter }
export default AppDialogActionFooter

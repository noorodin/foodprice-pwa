"use client"

import { type ReactNode, useState } from "react"
import { MoreVertical } from "lucide-react"
import { useTranslations } from "next-intl"

import AppButton from "@/common/components/element/AppButton"
import { AppPopover } from "@/common/components/element/AppPopover"

type AppTableHeaderFilterProps = {
  title: string
  children: ReactNode
  hasFilter: boolean
  openAriaLabel: string
  applyLabel?: string
  removeLabel?: string
  onApply: () => void
  onRemove: () => void
}

export function AppTableHeaderFilter({
  title,
  children,
  hasFilter,
  openAriaLabel,
  applyLabel,
  removeLabel,
  onApply,
  onRemove,
}: AppTableHeaderFilterProps) {
  const t = useTranslations("Common.table")
  const [open, setOpen] = useState(false)

  return (
    <AppPopover
      open={open}
      onOpenChange={setOpen}
      trigger={
        <AppButton aria-label={openAriaLabel} variant="ghost" size="icon-xs">
          <MoreVertical />
        </AppButton>
      }
    >
      <div className="space-y-3">
        <p className="font-medium">{title}</p>
        {children}
        <div className="flex items-center justify-between border-t pt-3">
          <AppButton
            content={removeLabel ?? t("removeFilter")}
            variant="ghost"
            size="sm"
            disabled={!hasFilter}
            onClick={() => {
              onRemove()
              setOpen(false)
            }}
          />
          <AppButton
            content={applyLabel ?? t("applyFilters")}
            size="sm"
            onClick={() => {
              onApply()
              setOpen(false)
            }}
          />
        </div>
      </div>
    </AppPopover>
  )
}

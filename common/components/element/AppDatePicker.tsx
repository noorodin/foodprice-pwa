"use client"

import { useState } from "react"
import { format as formatJalali } from "date-fns-jalali"

import AppCalendar from "@/common/components/element/AppCalendar"
import AppInput from "@/common/components/element/AppInput"
import { AppPopover } from "@/common/components/element/AppPopover"

type AppDatePickerProps = {
  name: string
  value?: Date
  placeholder?: string
  ariaLabel?: string
  onChange?: (date: Date | undefined) => void
}

export function AppDatePicker({
  name,
  value,
  placeholder,
  ariaLabel,
  onChange,
}: AppDatePickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <AppPopover
      open={open}
      onOpenChange={setOpen}
      align="start"
      className="w-fit p-0"
      trigger={
        <div>
          <AppInput
            name={name}
            aria-label={ariaLabel}
            placeholder={placeholder}
            value={value ? formatJalali(value, "yyyy/MM/dd") : ""}
            readOnly
          />
        </div>
      }
    >
      <AppCalendar
        calendar="jalali"
        mode="single"
        selected={value}
        onSelect={(date) => {
          onChange?.(date)
          setOpen(false)
        }}
      />
    </AppPopover>
  )
}

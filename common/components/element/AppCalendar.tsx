"use client"

import type { ComponentProps } from "react"
import { useLocale } from "next-intl"

import { Calendar } from "@/common/components/basic/calendar"
import { Label } from "@/common/components/basic/label"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"
import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"

type AppCalendarProps = ComponentProps<typeof Calendar> & {
  label?: string
  labelRequired?: boolean
  error?: string
  containerClassName?: ComponentProps<"section">["className"]
  calendar?: "jalali" | "gregorian"
}

function AppCalendar({
  label,
  labelRequired,
  error,
  containerClassName,
  calendar,
  ...props
}: AppCalendarProps) {
  const locale = useLocale()
  const direction = getDirection(locale)

  return (
    <section dir={direction} className={containerClassName}>
      {label && (
        <Label
          className={cn(
            "mb-1.5 inline-block w-full text-sm",
            error && "text-destructive"
          )}
        >
          {label}
          <AppFormRequired required={labelRequired} />
        </Label>
      )}
      <div
        aria-invalid={Boolean(error)}
        className={cn(
          "w-fit overflow-hidden rounded-xl border border-border bg-background",
          error && "border-destructive/60"
        )}
      >
        <Calendar
          calendar={calendar ?? (locale === "fa" ? "jalali" : "gregorian")}
          {...props}
        />
      </div>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export { AppCalendar }
export default AppCalendar

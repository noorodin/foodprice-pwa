"use client"

import { type ComponentProps, useState } from "react"
import { useLocale } from "next-intl"
import { cn } from "@/common/lib/utils"
import { Label } from "@/common/components/basic/label"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/common/components/basic/radio-group"
import { getDirection } from "@/common/i18n/utils"
import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"

type AppRadioBoxProps = {
  name: string
  label?: string
  error?: string | undefined
  labelClassName?: ComponentProps<"span">["className"]
  labelItemClassName?: ComponentProps<"label">["className"]
  className?: ComponentProps<"div">["className"]
  required?: boolean
  defaultValue?: string
  value?: string
  options?: { value: string; label: string }[]
  onChange?: (value: string) => void
  disabled?: boolean
}

function AppRadioBox({
  name,
  error,
  label,
  labelClassName,
  labelItemClassName,
  className,
  defaultValue = "",
  value: controlledValue,
  options,
  required,
  onChange,
  disabled = false,
}: AppRadioBoxProps) {
  const locale = useLocale()
  const direction = getDirection(locale)
  const [internalValue, setInternalValue] = useState(
    controlledValue ?? defaultValue
  )
  const value = controlledValue ?? internalValue

  const handleChange = (nextValue: string) => {
    if (controlledValue === undefined) {
      setInternalValue(nextValue)
    }

    onChange?.(nextValue)
  }

  return (
    <section>
      {label && (
        <Label
          className={cn(error && "text-destructive", "mb-1.5", labelClassName)}
        >
          {label}
          <AppFormRequired required={required} />
        </Label>
      )}
      <RadioGroup
        dir={direction}
        name={name}
        value={value}
        onValueChange={handleChange}
        disabled={disabled}
        aria-invalid={!!error}
        className={cn("gap-2", className)}
      >
        {options?.map((option) => {
          const optionId = `${name}-${option.value}`

          return (
            <section key={option.value} className="flex items-center gap-2">
              <RadioGroupItem
                value={option.value}
                id={optionId}
                aria-invalid={!!error}
              />
              <Label
                className={cn(
                  "cursor-pointer",
                  !!error && "text-destructive",
                  labelItemClassName
                )}
                htmlFor={optionId}
              >
                {option.label}
              </Label>
            </section>
          )
        })}
      </RadioGroup>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export default AppRadioBox

import { type ComponentProps, type ReactNode, useId, useState } from "react"
import { cn } from "@/common/lib/utils"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/common/components/basic/select"
import { Label } from "@/common/components/basic/label"
import AppFormRequired from "./AppFormRequired"
import AppFormError from "./AppFormError"
import { Spinner } from "../basic/spinner"
import { useLocale } from "next-intl"
import { getDirection } from "@/common/i18n/utils"

type AppSelectProps = {
  width?: number
  defaultOpen?: boolean
  defaultValue?: string
  value?: string
  placeholder?: string
  prefix?: ReactNode
  prefixClassName?: ComponentProps<"span">["className"]
  ariaLabel?: string
  options?: { label: string; value: string; flag?: string; icon?: IconType }[]
  noOptionText?: string
  name?: string
  label?: string
  required?: boolean
  error?: string | undefined
  selectContentClass?: ComponentProps<"div">["className"]
  className?: ComponentProps<"div">["className"]
  onChange?: (value: string) => void
  disabled?: boolean
  loading?: boolean
  labelClassName?: ComponentProps<"span">["className"]
  itemClassName?: ComponentProps<"span">["className"]
  iconClassName?: ComponentProps<"span">["className"]
  triggerName?: string
}

function AppSelect({
  width,
  defaultOpen = false,
  defaultValue = "",
  value: controlledValue,
  placeholder = "",
  prefix,
  prefixClassName,
  ariaLabel,
  options,
  name,
  label,
  required,
  error,
  selectContentClass,
  className,
  onChange,
  disabled = false,
  loading = false,
  labelClassName,
  iconClassName,
  triggerName,
}: AppSelectProps) {
  const locale = useLocale()
  const direction = getDirection(locale)
  const generatedId = useId()
  const triggerId = triggerName ?? name ?? generatedId
  const [internalValue, setInternalValue] = useState(defaultValue)
  const value = controlledValue ?? internalValue

  const handleChange = (value: string) => {
    if (controlledValue === undefined) {
      setInternalValue(value)
    }
    onChange?.(value)
  }

  return (
    <section>
      {label && (
        <Label
          htmlFor={triggerId}
          className={cn(
            error && "text-destructive",
            "mb-2 inline-block w-full text-sm",
            labelClassName
          )}
        >
          {label}
          <AppFormRequired required={required} />
        </Label>
      )}
      <Select
        defaultOpen={defaultOpen}
        value={value}
        onValueChange={handleChange}
        dir={direction!}
      >
        <SelectTrigger
          id={triggerId}
          disabled={disabled}
          style={{ width: width }}
          aria-invalid={!!error}
          aria-label={ariaLabel}
          className={cn(
            "cursor-pointer border-input bg-background hover:bg-primary/30",
            "w-full rounded-lg border-2 border-app-border bg-transparent px-4 text-base hover:bg-transparent data-[size=default]:h-12",
            !value && "text-muted-foreground",
            className
          )}
          name={triggerName}
        >
          <input
            name={name}
            value={value}
            className="hidden"
            onChange={() => {}}
          />
          {prefix && (
            <span className={cn("shrink-0", prefixClassName)}>{prefix}</span>
          )}
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent
          className={cn("z-50", selectContentClass)}
          collisionPadding={0}
          align="start"
          dir={direction}
        >
          <SelectGroup dir={direction}>
            {(options == undefined || options?.length == 0) && (
              <span className="block py-2 text-center">
                {loading ? (
                  <Spinner data-icon="inline-start" />
                ) : (
                  <span className="text-sm text-popover-foreground">
                    {"noOption"}
                  </span>
                )}
              </span>
            )}

            {options?.map((option) => {
              const Icon = option.icon
              return (
                <SelectItem
                  className={cn(`app-${direction}`, "py-2.25")}
                  dir={direction}
                  key={option.value}
                  value={option.value}
                >
                  <span className="flex items-center gap-1">
                    {option.flag && (
                      <span className={cn("fi h-4", `fi-${option.flag}`)} />
                    )}
                    {Icon && <Icon className={iconClassName} />}
                    {option.label}
                  </span>
                </SelectItem>
              )
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export default AppSelect

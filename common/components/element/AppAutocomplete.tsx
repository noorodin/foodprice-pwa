"use client"

import { type ComponentProps, type ReactNode, useState } from "react"
import { Check, ChevronsUpDown } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { Button } from "@/common/components/basic/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/common/components/basic/command"
import { Label } from "@/common/components/basic/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/common/components/basic/popover"
import { Spinner } from "@/common/components/basic/spinner"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"
import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"

type AppAutocompleteOption = { value: string; label: string; icon?: ReactNode }
type AppAutocompleteValue = string | string[]

type AppAutocompleteProps = {
  placeholder?: string
  name?: string
  options: AppAutocompleteOption[]
  width?: string | undefined
  label?: string
  required?: boolean
  error?: string
  defaultValue?: AppAutocompleteValue
  value?: AppAutocompleteValue
  onChange?: (value: AppAutocompleteValue) => void
  contentClassName?: ComponentProps<"div">["className"]
  disabled?: boolean
  ref?: React.Ref<HTMLInputElement>
  triggerClassName?: ComponentProps<"button">["className"]
  iconClassName?: ComponentProps<"span">["className"]
  allowDeselect?: boolean
  multiple?: boolean
  isLoading?: boolean
  onSearch?: (value: string) => void
  onClear?: () => void
  onClose?: () => void
  searchInputAdornment?: ReactNode
  searchInputClassName?: ComponentProps<"span">["className"]
  searchPlaceholder?: string
  emptyText?: string
}

function AppAutocomplete({
  placeholder,
  name,
  options,
  width = "100%",
  required,
  label,
  error,
  defaultValue = "",
  value: controlledValue,
  onChange,
  contentClassName,
  ref,
  disabled = false,
  triggerClassName,
  allowDeselect = true,
  multiple = false,
  iconClassName = "text-muted-foreground",
  isLoading = false,
  onSearch,
  onClear,
  onClose,
  searchInputAdornment,
  searchInputClassName,
  searchPlaceholder,
  emptyText,
}: AppAutocompleteProps) {
  const locale = useLocale()
  const t = useTranslations("Autocomplete")
  const direction = getDirection(locale)
  const [open, setOpen] = useState(false)
  const [internalValue, setInternalValue] =
    useState<AppAutocompleteValue>(defaultValue)
  const value = controlledValue ?? internalValue
  const selectedValues = Array.isArray(value) ? value : value ? [value] : []
  const selectedOptions = options.filter((option) =>
    selectedValues.includes(option.value)
  )
  const selectPlaceholder = placeholder ?? t("selectOption")
  const searchInputPlaceholder = searchPlaceholder ?? t("search")
  const noOptionsText = emptyText ?? t("noOptionsFound")

  const updateValue = (nextValue: AppAutocompleteValue) => {
    if (controlledValue === undefined) setInternalValue(nextValue)
    onChange?.(nextValue)
    if ((Array.isArray(nextValue) && !nextValue.length) || nextValue === "") {
      onClear?.()
    }
  }
  const handleSelect = (selectedValue: string) => {
    if (multiple) {
      const nextValue = selectedValues.includes(selectedValue)
        ? selectedValues.filter((value) => value !== selectedValue)
        : [...selectedValues, selectedValue]
      updateValue(nextValue)
      return
    }

    const nextValue =
      allowDeselect && selectedValue === value ? "" : selectedValue
    updateValue(nextValue)
    setOpen(false)
  }
  const handleOpenChange = (nextOpen: boolean) => {
    if (disabled) return
    setOpen(nextOpen)
    if (!nextOpen) onClose?.()
  }

  return (
    <section>
      {label && (
        <Label
          htmlFor={name}
          className={cn(
            error && "text-destructive",
            "mb-1.5 inline-block w-full text-sm"
          )}
        >
          {label}
          <AppFormRequired required={required} />
        </Label>
      )}
      <Popover open={open} onOpenChange={handleOpenChange} modal>
        <input
          ref={ref}
          name={name}
          value={selectedValues.join(",")}
          className="hidden"
          onChange={() => {}}
          aria-hidden="true"
          tabIndex={-1}
        />
        <PopoverTrigger asChild>
          <Button
            id={name}
            variant="outline"
            role="combobox"
            type="button"
            aria-expanded={open}
            aria-invalid={!!error}
            disabled={disabled}
            className={cn(
              "justify-between overflow-hidden border-input bg-background hover:bg-primary/30",
              !selectedValues.length && "text-muted-foreground",
              triggerClassName
            )}
            style={{ width }}
          >
            <span className="truncate">
              {selectedOptions.length
                ? selectedOptions.map((option) => option.label).join(", ")
                : selectPlaceholder}
            </span>
            <ChevronsUpDown
              className="shrink-0 opacity-50"
              aria-hidden="true"
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className={cn("p-0", contentClassName)}
          style={{ width }}
          collisionPadding={0}
          align="start"
          dir={direction}
        >
          <Command dir={direction}>
            <CommandInput
              placeholder={isLoading ? "" : searchInputPlaceholder}
              className={cn("h-9", searchInputClassName)}
              onValueChange={onSearch}
            />
            {searchInputAdornment}
            <CommandList className={cn(options.length >= 9 && "max-h-75")}>
              <CommandEmpty>
                {isLoading ? <Spinner /> : noOptionsText}
              </CommandEmpty>
              <CommandGroup>
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={handleSelect}
                    keywords={[option.value, option.label]}
                  >
                    {option.icon && (
                      <span className={iconClassName}>{option.icon}</span>
                    )}
                    {option.label}
                    <Check
                      className={cn(
                        "ms-auto",
                        selectedValues.includes(option.value)
                          ? "opacity-100"
                          : "opacity-0"
                      )}
                      aria-hidden="true"
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export type {
  AppAutocompleteOption,
  AppAutocompleteProps,
  AppAutocompleteValue,
}
export { AppAutocomplete }
export default AppAutocomplete

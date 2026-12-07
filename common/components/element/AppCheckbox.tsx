import {
  type ComponentProps,
  type ReactNode,
  useCallback,
  useState,
} from "react"
import { CheckedState } from "radix-ui/checkbox"
import { cn } from "@/common/lib/utils"
import { Checkbox } from "@/common/components/basic/checkbox"
import { Label } from "@/common/components/basic/label"
import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"

type AppCheckBoxProps = {
  name: string
  label: ReactNode
  error?: string | undefined
  className?: ComponentProps<"div">["className"]
  defaultChecked?: boolean
  required?: boolean
  onChange?: (value: CheckedState) => void
  value?: CheckedState
  ref?: React.Ref<HTMLSpanElement>
  wrapperClassName?: ComponentProps<"section">["className"]
  disabled?: boolean
}

function AppCheckBox({
  name,
  label,
  className,
  error,
  defaultChecked = false,
  required,
  onChange,
  value: controlledValue,
  ref,
  wrapperClassName,
  disabled = false,
}: AppCheckBoxProps) {
  const [internalChecked, setInternalChecked] =
    useState<CheckedState>(defaultChecked)
  const checked = controlledValue ?? internalChecked

  const handleChange = (check: CheckedState) => {
    if (controlledValue === undefined) {
      setInternalChecked(check)
    }
    onChange?.(check)
  }

  const handleClear = useCallback(() => {
    if (controlledValue === undefined) {
      setInternalChecked(false)
    }
    onChange?.(false)
  }, [controlledValue, onChange])

  return (
    <section className={wrapperClassName}>
      <section className="flex items-center gap-2">
        <span
          onClick={handleClear}
          role="button"
          className="hidden"
          ref={ref}
        />
        <Checkbox
          {...(controlledValue === undefined
            ? { defaultChecked }
            : { checked })}
          onCheckedChange={handleChange}
          name={name}
          id={name}
          aria-invalid={!!error}
          className={cn("cursor-pointer", className)}
          disabled={disabled}
        />

        <Label
          htmlFor={name}
          className={cn(
            error && "text-destructive",
            "cursor-pointer text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
          )}
        >
          {label}
          <AppFormRequired required={required} />
        </Label>
      </section>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export default AppCheckBox

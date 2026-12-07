import {
  type ChangeEvent,
  type ComponentProps,
  type InputHTMLAttributes,
  type ReactNode,
  useState,
} from "react"
import { X } from "lucide-react"
import { cn } from "@/common/lib/utils"
import { Label } from "@/common/components/basic/label"
import { Input } from "@/common/components/basic/input"
import { Button } from "@/common/components/basic/button"
import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"
import { normalizeDigits } from "@/common/utils/number"

type AppInputProps = InputHTMLAttributes<HTMLInputElement> & {
  name?: string
  label?: string
  placeholder?: string | undefined
  numeric?: boolean
  defaultValue?: string | number
  error?: string | undefined
  wrapperClassName?: ComponentProps<"input">["className"]
  required?: boolean
  icon?: ReactNode
  textLeft?: boolean
  clearable?: boolean
  ref?: React.Ref<HTMLInputElement>
  node?: ReactNode | false
  onClear?: () => void
  clearClassName?: ComponentProps<"button">["className"]
  clearRef?: React.Ref<HTMLButtonElement>
  startIcon?: IconType
  startIconClassName?: ComponentProps<"span">["className"]
  endAdornment?: ReactNode
}

function AppInput({
  name,
  label,
  type = "text",
  placeholder,
  className,
  numeric = false,
  defaultValue = "",
  value: controlledValue,
  error,
  wrapperClassName,
  required,
  icon: Icon,
  textLeft = false,
  onChange,
  clearable = false,
  onClear,
  ref,
  node,
  clearClassName,
  disabled,
  clearRef,
  startIcon: StartIcon,
  startIconClassName,
  endAdornment,
  ...props
}: AppInputProps) {
  const [internalValue, setInternalValue] = useState<string>(
    controlledValue !== undefined
      ? String(controlledValue)
      : String(defaultValue || "")
  )

  const displayValue =
    controlledValue !== undefined ? String(controlledValue) : internalValue

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    let nextVal = e.target.value

    if (numeric) {
      nextVal = normalizeDigits(nextVal).replace(/\D/g, "")
      e.target.value = nextVal
    }

    if (controlledValue === undefined) {
      setInternalValue(nextVal)
    }

    onChange?.(e)
  }

  const handleClearText = () => {
    if (controlledValue === undefined) {
      setInternalValue("")
    }

    const syntheticEvent = {
      target: { name, value: "", type },
      currentTarget: { name, value: "", type },
    } as ChangeEvent<HTMLInputElement>

    onChange?.(syntheticEvent)
    onClear?.()
  }

  return (
    <section className={wrapperClassName}>
      {label && (
        <Label
          htmlFor={name}
          className={cn(
            error && "text-destructive",
            "mb-2 inline-block w-full text-sm"
          )}
        >
          {label}
          <AppFormRequired required={required} />
        </Label>
      )}
      <section className="group relative m-auto flex items-center">
        {Icon && (
          <label
            className="flex h-9 w-9 items-center justify-center rounded-s-md border border-e-0 border-input bg-muted text-muted-foreground"
            htmlFor={name}
          >
            {Icon}
          </label>
        )}

        {StartIcon && (
          <label
            className={cn(
              "absolute inset-s-3 top-0 bottom-0 inline-flex h-full items-center text-muted-foreground",
              startIconClassName
            )}
            htmlFor={name}
          >
            <StartIcon />
          </label>
        )}

        <Input
          ref={ref}
          {...props}
          disabled={disabled}
          value={displayValue}
          onChange={handleChange}
          name={name}
          type={numeric ? "text" : type}
          id={name}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={cn(
            "bg-background",
            "h-12 w-full rounded-lg border-2 border-app-border bg-transparent px-4 text-base hover:bg-transparent",
            clearable && "pe-8",
            StartIcon && "ps-9",
            Icon && "rounded-s-none",
            Icon && displayValue && (numeric || textLeft) && "input-with-icon",
            (numeric || textLeft) && displayValue && "dir-ltr text-left",
            numeric && displayValue && clearable && "pe-8",
            className
          )}
        />

        {clearable && displayValue && (
          <Button
            ref={clearRef}
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
              "absolute inset-e-2 top-0 bottom-0 my-auto size-6 p-0 text-muted-foreground hover:text-destructive",
              clearClassName
            )}
            disabled={disabled}
            onClick={handleClearText}
          >
            <X className="size-4" />
          </Button>
        )}

        {endAdornment}
        {node}
      </section>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export default AppInput

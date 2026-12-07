import { type ComponentProps, type InputHTMLAttributes } from "react"
import { cn } from "@/common/lib/utils"
import { Label } from "@/common/components/basic/label"
import AppFormError from "./AppFormError"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../basic/input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"

type AppInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
> & {
  name?: string
  label?: string
  error?: string | undefined
  wrapperClassName?: ComponentProps<"input">["className"]
  maxLength?: number
  value?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
}

function AppInputOTP({
  name,
  label,
  error,
  wrapperClassName,
  maxLength = 6,
  value,
  onChange,
  onComplete,
  ...props
}: AppInputProps) {
  const handleChange = (val: string) => {
    onChange?.(val)

    if (val.length === maxLength) {
      onComplete?.(val)
    }
  }

  return (
    <section className={wrapperClassName}>
      {label && (
        <Label
          htmlFor={name}
          className={cn(
            error && "text-destructive",
            "mb-1.5 inline-block w-full text-sm"
          )}
        >
          {label}
        </Label>
      )}
      <section dir="ltr" className="flex justify-end">
        <InputOTP
          id={name || "digits-only"}
          maxLength={maxLength}
          pattern={REGEXP_ONLY_DIGITS}
          value={value}
          onChange={handleChange}
          onComplete={onComplete}
          {...props}
        >
          <InputOTPGroup>
            {Array.from({ length: maxLength }, (_, index) => (
              <InputOTPSlot key={index} index={index} aria-invalid={!!error} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </section>
      {error && <AppFormError error={error} className="px-0" />}
    </section>
  )
}

export default AppInputOTP

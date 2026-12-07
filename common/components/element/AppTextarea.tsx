"use client"

import * as React from "react"

import { Label } from "@/common/components/basic/label"
import { Textarea } from "@/common/components/basic/textarea"
import { cn } from "@/common/lib/utils"

import AppFormError from "./AppFormError"
import AppFormRequired from "./AppFormRequired"

type AppTextareaProps = React.ComponentPropsWithoutRef<typeof Textarea> & {
  label?: React.ReactNode
  error?: string
  wrapperClassName?: React.ComponentProps<"section">["className"]
  required?: boolean
}

const AppTextarea = React.forwardRef<HTMLTextAreaElement, AppTextareaProps>(
  (
    {
      "aria-invalid": ariaInvalid,
      className,
      error,
      id,
      label,
      name,
      required,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const textareaId = id ?? name ?? generatedId

    return (
      <section className={wrapperClassName}>
        {label != null && (
          <Label
            htmlFor={textareaId}
            className={cn(
              error && "text-destructive",
              "mb-1.5 inline-block w-full text-sm"
            )}
          >
            {label}
            <AppFormRequired required={required} />
          </Label>
        )}
        <Textarea
          ref={ref}
          id={textareaId}
          name={name}
          required={required}
          aria-invalid={ariaInvalid ?? Boolean(error)}
          className={className}
          {...props}
        />
        {error && <AppFormError error={error} className="px-0" />}
      </section>
    )
  }
)

AppTextarea.displayName = "AppTextarea"

export type { AppTextareaProps }
export { AppTextarea }
export default AppTextarea

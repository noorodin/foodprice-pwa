"use client"

import { type ComponentProps, type ReactNode, useId } from "react"

import { Label } from "@/common/components/basic/label"
import { Switch } from "@/common/components/basic/switch"
import { cn } from "@/common/lib/utils"

type AppSwitchProps = ComponentProps<typeof Switch> & {
  label?: ReactNode
  wrapperClassName?: ComponentProps<"div">["className"]
}

function AppSwitch({
  className,
  disabled,
  id,
  label,
  wrapperClassName,
  ...props
}: AppSwitchProps) {
  const generatedId = useId()
  const switchId = id ?? generatedId

  const control = (
    <Switch
      id={switchId}
      disabled={disabled}
      className={cn("cursor-pointer", className)}
      {...props}
    />
  )

  if (label == null) return control

  return (
    <div className={cn("flex items-center gap-2", wrapperClassName)}>
      {control}
      <Label
        htmlFor={switchId}
        className="cursor-pointer text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
      >
        {label}
      </Label>
    </div>
  )
}

export type { AppSwitchProps }
export { AppSwitch }
export default AppSwitch

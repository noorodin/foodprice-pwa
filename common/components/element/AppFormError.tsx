import type { ComponentProps } from "react"
import { cn } from "@/common/lib/utils"

type AppFormErrorProps = {
  error?: string | undefined
  className?: ComponentProps<"span">["className"]
}

function AppFormError({ error, className }: AppFormErrorProps) {
  return (
    error && (
      <span
        className={cn("mt-2 block px-2 text-xs text-destructive", className)}
      >
        * {error}
      </span>
    )
  )
}

export default AppFormError

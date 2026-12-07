import type { ReactNode } from "react"
import { CircleAlert } from "lucide-react"

import { cn } from "@/common/lib/utils"
import AppButton from "./AppButton"

type AppErrorStateProps = {
  message: ReactNode
  retryLabel: ReactNode
  onRetry: () => void
  className?: string
  iconClassName?: string
  messageClassName?: string
  retryButtonSize?: "sm" | "default" | "lg" | "icon"
}

function AppErrorState({
  message,
  retryLabel,
  onRetry,
  className,
  iconClassName,
  messageClassName,
  retryButtonSize = "sm",
}: AppErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn("flex flex-col items-center gap-4", className)}
    >
      <span
        className={cn(
          "grid size-12 place-items-center rounded-full bg-destructive-muted text-destructive",
          iconClassName
        )}
      >
        <CircleAlert className="size-6" aria-hidden="true" />
      </span>
      <p className={messageClassName}>{message}</p>
      <AppButton variant="outline" size={retryButtonSize} onClick={onRetry}>
        {retryLabel}
      </AppButton>
    </div>
  )
}

export type { AppErrorStateProps }
export { AppErrorState }
export default AppErrorState

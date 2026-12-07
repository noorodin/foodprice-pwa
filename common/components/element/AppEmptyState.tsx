import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/common/lib/utils"

type AppEmptyStateProps = {
  icon: LucideIcon
  message: ReactNode
  action?: ReactNode
  className?: string
  iconClassName?: string
}

function AppEmptyState({
  icon: Icon,
  message,
  action,
  className,
  iconClassName,
}: AppEmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <span
        className={cn(
          "grid size-12 place-items-center rounded-full bg-icon-background text-app-foreground",
          iconClassName
        )}
      >
        <Icon className="size-6" aria-hidden="true" />
      </span>
      <p className="text-sm font-medium">{message}</p>
      {action}
    </div>
  )
}

export type { AppEmptyStateProps }
export { AppEmptyState }
export default AppEmptyState

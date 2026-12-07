import type { ComponentProps, ReactNode } from "react"

import AppCard from "@/common/components/element/AppCard"
import AppSkeleton from "./AppSkeleton"
import { cn } from "@/common/lib/utils"

type AppSummaryCardIconVariant =
  "default" | "destructive" | "info" | "secondary" | "success" | "warning"

type AppSummaryCardProps = Omit<
  ComponentProps<typeof AppCard>,
  | "children"
  | "contentClassName"
  | "description"
  | "footer"
  | "loading"
  | "title"
> & {
  title: ReactNode
  value: ReactNode
  valueLabel?: ReactNode
  supportingContent?: ReactNode
  icon: ReactNode
  iconVariant?: AppSummaryCardIconVariant
  iconClassName?: string
  loading?: boolean
}

const iconVariantClasses: Record<AppSummaryCardIconVariant, string> = {
  default: "bg-primary/10 text-primary",
  destructive: "bg-pending-muted text-pending",
  info: "bg-info-muted text-info",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success-muted text-success",
  warning: "bg-warning-muted text-warning",
}

function AppSummaryCard({
  className,
  title,
  value,
  valueLabel,
  supportingContent,
  icon,
  iconVariant = "default",
  iconClassName,
  loading = false,
  ...props
}: AppSummaryCardProps) {
  return (
    <AppCard
      className={cn("min-h-22 gap-0 rounded-lg py-0 shadow-sm", className)}
      contentClassName="flex min-h-22 items-center gap-3 px-5 py-4"
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <>
          <AppSkeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <AppSkeleton className="h-5 w-32" />
            <AppSkeleton className="h-3 w-16" />
          </div>
          <AppSkeleton className="h-3 w-24" />
        </>
      ) : (
        <>
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-full [&>svg]:size-5",
              iconVariantClasses[iconVariant],
              iconClassName
            )}
          >
            {icon}
          </div>
          <div className="min-w-0 flex-1 space-y-1 text-start text-app-foreground">
            <p className="text-sm">{title}</p>
            <div className="flex items-start justify-between gap-1">
              <p className="flex items-baseline gap-1 text-xs">
                <span className="text-2xl font-medium text-app-title">
                  {value}
                </span>
                {valueLabel && <span className="ms-1">{valueLabel}</span>}
              </p>

              {supportingContent && (
                <div className="shrink-0 text-end text-xs text-app-foreground">
                  {supportingContent}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </AppCard>
  )
}

export type { AppSummaryCardIconVariant, AppSummaryCardProps }
export { AppSummaryCard }
export default AppSummaryCard

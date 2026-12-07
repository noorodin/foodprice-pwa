import type { ComponentProps, ReactNode } from "react"

import { Badge } from "@/common/components/basic/badge"
import { cn } from "@/common/lib/utils"

type AppBadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "success"
  | "pending"
  | "destructive"
  | "warning"
  | "info"
  | "outline"
  | "electricity"
  | "gas"
  | "water"

type AppBadgeSize = "sm" | "md" | "lg"

type AppBadgeProps = Omit<ComponentProps<typeof Badge>, "variant"> & {
  variant?: AppBadgeVariant
  size?: AppBadgeSize
  children: ReactNode
}

const variantClasses: Record<AppBadgeVariant, string> = {
  default: "bg-primary text-primary-foreground",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  success: "border-transparent bg-success-muted text-success",
  pending: "border-transparent bg-pending-muted text-pending",
  destructive: "border-transparent bg-destructive-muted text-destructive",
  warning: "border-transparent bg-warning-muted text-warning",
  info: "border-transparent bg-info-muted text-info",
  outline: "border-border bg-transparent text-foreground",
  electricity:
    "border-transparent bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300",
  gas: "border-transparent bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300",
  water:
    "border-transparent bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300",
}

const sizeClasses: Record<AppBadgeSize, string> = {
  sm: "px-1.5 py-0 text-[0.6875rem] h-5",
  md: "px-2.5 py-1 text-xs h-8",
  lg: "px-2.5 py-1 text-sm h-10",
}

export function AppBadge({
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: AppBadgeProps) {
  return (
    <Badge
      className={cn(
        variantClasses[variant],
        sizeClasses[size],
        "font-medium",
        className
      )}
      {...props}
    >
      {children}
    </Badge>
  )
}

export type { AppBadgeProps, AppBadgeSize, AppBadgeVariant }
export default AppBadge

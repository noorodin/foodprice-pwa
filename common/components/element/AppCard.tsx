import type { ComponentProps, ReactNode } from "react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/common/components/basic/card"
import AppSkeleton from "./AppSkeleton"

type AppCardProps = Omit<ComponentProps<typeof Card>, "title"> & {
  title?: ReactNode
  description?: ReactNode
  action?: ReactNode
  footer?: ReactNode
  children: ReactNode
  contentClassName?: string
  titleClassName?: string
  actionClassName?: string
  footerClassName?: string
  loading?: boolean
  emptyState?: ReactNode
}

function AppCard({
  title,
  description,
  action,
  footer,
  children,
  contentClassName,
  titleClassName,
  actionClassName,
  footerClassName,
  loading = false,
  emptyState,
  ...props
}: AppCardProps) {
  const hasHeader = title || description || action

  return (
    <Card {...props}>
      {hasHeader && (
        <CardHeader>
          {title && <CardTitle className={titleClassName}>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
          {action && (
            <CardAction className={actionClassName}>{action}</CardAction>
          )}
        </CardHeader>
      )}
      <CardContent className={contentClassName}>
        {loading ? (
          <div className="grid gap-3" aria-busy="true">
            <AppSkeleton className="h-4 w-3/4" />
            <AppSkeleton className="h-4 w-full" />
            <AppSkeleton className="h-4 w-5/6" />
          </div>
        ) : emptyState ? (
          emptyState
        ) : (
          children
        )}
      </CardContent>
      {footer && <CardFooter className={footerClassName}>{footer}</CardFooter>}
    </Card>
  )
}

export type { AppCardProps }
export { AppCard }
export default AppCard

import type { ComponentProps, ReactNode } from "react"

import AppCard from "@/common/components/element/AppCard"
import AppSkeleton from "./AppSkeleton"
import { cn } from "@/common/lib/utils"

type AppStateCardProps = Omit<
  ComponentProps<typeof AppCard>,
  | "children"
  | "contentClassName"
  | "description"
  | "footer"
  | "loading"
  | "title"
> & {
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  loading?: boolean
}

function AppStateCard({
  className,
  title,
  description,
  children,
  loading = false,
  ...props
}: AppStateCardProps) {
  return (
    <AppCard
      className={cn(
        "h-33 w-full gap-2 rounded-lg px-1 py-5 text-xs shadow-sm",
        className
      )}
      title={loading ? <AppSkeleton className="mb-1 h-4 w-1/4" /> : title}
      titleClassName="text-xs font-normal text-app-foreground"
      contentClassName="flex flex-col flex-1 text-2xl font-medium"
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <div className="w-full space-y-3">
          <AppSkeleton className="h-8 w-3/7" />
          <AppSkeleton className="h-4 w-1/2" />
        </div>
      ) : (
        <>
          <div className="w-full">{children}</div>
          {description && (
            <p className="mt-3 text-xs text-app-foreground">{description}</p>
          )}
        </>
      )}
    </AppCard>
  )
}

export type { AppStateCardProps }
export { AppStateCard }
export default AppStateCard

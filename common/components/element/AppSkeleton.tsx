import { Skeleton } from "@/common/components/basic/skeleton"
import { cn } from "@/common/lib/utils"

function AppSkeleton({
  className,
  ...props
}: React.ComponentProps<typeof Skeleton>) {
  return <Skeleton className={cn("bg-secondary", className)} {...props} />
}

export type { AppSkeletonProps }
export { AppSkeleton }
export default AppSkeleton

type AppSkeletonProps = React.ComponentProps<typeof Skeleton>

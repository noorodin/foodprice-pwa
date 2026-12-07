import type { ComponentProps } from "react"

import { Separator } from "@/common/components/basic/separator"
import { cn } from "@/common/lib/utils"

type AppSeparatorSpacing = "none" | "sm" | "md" | "lg"

type AppSeparatorProps = ComponentProps<typeof Separator> & {
  spacing?: AppSeparatorSpacing
}

const horizontalSpacingClasses: Record<AppSeparatorSpacing, string> = {
  none: "my-1",
  sm: "my-2",
  md: "my-4",
  lg: "my-6",
}

const verticalSpacingClasses: Record<AppSeparatorSpacing, string> = {
  none: "mx-1",
  sm: "mx-2",
  md: "mx-4",
  lg: "mx-6",
}

function AppSeparator({
  orientation = "horizontal",
  decorative = true,
  spacing = "none",
  className,
  ...props
}: AppSeparatorProps) {
  return (
    <Separator
      decorative={decorative}
      orientation={orientation}
      className={cn(
        orientation === "horizontal"
          ? horizontalSpacingClasses[spacing]
          : verticalSpacingClasses[spacing],
        className
      )}
      {...props}
    />
  )
}

export type { AppSeparatorProps, AppSeparatorSpacing }
export { AppSeparator }
export default AppSeparator

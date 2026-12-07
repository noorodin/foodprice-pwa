import * as React from "react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/common/components/basic/card"
import { cn } from "@/common/lib/utils"

type AppChartLegendItem = {
  label: React.ReactNode
  color: string
  marker: "line" | "square"
}

type AppChartContainerProps = Omit<
  React.ComponentProps<typeof Card>,
  "children"
> & {
  children: React.ReactNode
  contentClassName?: React.ComponentProps<typeof CardContent>["className"]
  legendItems?: AppChartLegendItem[]
  subtitle?: React.ReactNode
  title?: React.ReactNode
}

function AppChartContainer({
  children,
  className,
  contentClassName,
  legendItems,
  subtitle,
  title,
  ...props
}: AppChartContainerProps) {
  const hasHeader =
    title != null || subtitle != null || (legendItems?.length ?? 0) > 0

  return (
    <Card className={cn("w-full gap-y-0", className)} {...props}>
      {hasHeader && (
        <CardHeader>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-6 md:gap-y-3 md:px-3">
            <div className="grid gap-1">
              {title != null && <CardTitle>{title}</CardTitle>}
              {subtitle != null && (
                <div className="text-[10px]! text-muted-foreground md:text-xs!">
                  {subtitle}
                </div>
              )}
            </div>
            {legendItems?.length ? (
              <div className="ms-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                {legendItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className={cn(
                        item.marker === "line"
                          ? "h-0.75 w-4 rounded-full"
                          : "size-3 rounded-xs"
                      )}
                      style={{ backgroundColor: item.color }}
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </CardHeader>
      )}
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  )
}

export type { AppChartContainerProps, AppChartLegendItem }
export { AppChartContainer }
export default AppChartContainer

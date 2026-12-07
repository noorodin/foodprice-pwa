"use client"

import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/common/lib/utils"

type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    color?: string
  }
>

const ChartContext = React.createContext<{ config: ChartConfig } | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within a ChartContainer")
  }

  return context
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`

  const cssVariables = Object.entries(config)
    .filter(([, item]) => item.color)
    .map(([key, item]) => `--color-${key}: ${item.color};`)
    .join(" ")

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-chart-grid [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none [&_.recharts-tooltip-cursor]:fill-muted",
          className
        )}
        {...props}
      >
        <style>{`[data-chart=${chartId}] { ${cssVariables} }`}</style>
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

function ChartTooltip({
  ...props
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip>) {
  return <RechartsPrimitive.Tooltip {...props} />
}

function ChartTooltipContent({
  active,
  payload,
  label,
  labelFormatter,
  formatter,
}: Partial<
  Omit<
    RechartsPrimitive.TooltipContentProps<number, string>,
    "formatter" | "labelFormatter"
  >
> & {
  labelFormatter?: (value: string | number) => React.ReactNode
  formatter?: (value: number) => React.ReactNode
}) {
  const { config } = useChart()

  if (!active || !payload?.length) return null

  return (
    <div className="grid min-w-32 gap-1.5 rounded-lg border bg-background px-3 py-2 text-xs shadow-xl">
      {label != null && (
        <div className="font-medium">
          {labelFormatter &&
          (typeof label === "string" || typeof label === "number")
            ? labelFormatter(label)
            : label}
        </div>
      )}
      {payload.map((item) => {
        const key = String(item.dataKey ?? item.name)
        const series = config[key]
        const value = Number(item.value)

        return (
          <div key={key} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <span
                className="size-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {series?.label ?? item.name}
            </div>
            <span className="font-medium text-foreground">
              {formatter ? formatter(value) : value}
            </span>
          </div>
        )
      })}
    </div>
  )
}

export type { ChartConfig }
export { ChartContainer, ChartTooltip, ChartTooltipContent }

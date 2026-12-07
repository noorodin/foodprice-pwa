"use client"

import * as React from "react"
import {
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  ReferenceArea,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  type ChartConfig,
  ChartTooltip,
  ChartTooltipContent,
} from "@/common/components/basic/chart"
import { cn } from "@/common/lib/utils"

type ChartDatum = Record<string, string | number>

type AppLineChartYearRange = {
  start: string | number
  end: string | number
  label: string | number
}

type AppLineChartProps<TData extends ChartDatum> = {
  data: TData[]
  xAxisKey: Extract<keyof TData, string>
  lineKey: Extract<keyof TData, string>
  seriesLabel: React.ReactNode
  className?: string
  height?: number
  isAnimationActive?: boolean
  isRTL?: boolean
  mobileBehavior?: "none" | "scroll"
  mobileMinWidth?: number
  showValueLabels?: boolean
  formatValue?: (value: number) => string
  formatXAxis?: (value: string | number) => string
  yearRanges?: AppLineChartYearRange[]
  selectedRange?: Array<string | number>
}

function AppLineChart<TData extends ChartDatum>({
  className,
  data,
  formatValue,
  formatXAxis,
  height = 300,
  isAnimationActive = true,
  isRTL = false,
  lineKey,
  mobileBehavior = "scroll",
  mobileMinWidth = 720,
  seriesLabel,
  showValueLabels = true,
  selectedRange,
  xAxisKey,
  yearRanges,
}: AppLineChartProps<TData>) {
  const isScrollableOnMobile = mobileBehavior === "scroll"
  const selectedRangeKeys = new Set(selectedRange?.map(String))
  const selectedAreaRanges = data.reduce<
    Array<{ start: string; end: string; endIndex: number }>
  >((ranges, item, index) => {
    const key = String(item[xAxisKey])

    if (!selectedRangeKeys.has(key)) return ranges

    const previousKey =
      index > 0 ? String(data[index - 1][xAxisKey]) : undefined
    const previousIsSelected =
      previousKey != null && selectedRangeKeys.has(previousKey)
    const currentRange = ranges.at(-1)

    if (previousIsSelected && currentRange) {
      currentRange.end = key
      currentRange.endIndex = index
    } else {
      ranges.push({ start: key, end: key, endIndex: index })
    }

    return ranges
  }, [])

  const chartConfig = {
    [lineKey]: {
      label: seriesLabel,
      color: "var(--chart-line)",
    },
  } satisfies ChartConfig

  return (
    <div
      className={cn(
        "relative",
        isScrollableOnMobile && "overflow-x-auto overscroll-x-contain"
      )}
    >
      <div
        style={isScrollableOnMobile ? { minWidth: mobileMinWidth } : undefined}
      >
        <ChartContainer
          config={chartConfig}
          className={cn("relative z-10 w-full", className)}
          style={{ height }}
        >
          <LineChart
            accessibilityLayer
            data={data}
            margin={{
              top: yearRanges?.length ? 52 : showValueLabels ? 28 : 12,
              right: 5,
              bottom: 5,
              left: 10,
            }}
          >
            {yearRanges?.map((range) => (
              <ReferenceArea
                key={`${range.start}-${range.end}`}
                fill="var(--chart-range)"
                fillOpacity={0}
                label={{
                  value: range.label,
                  position: "top",
                  fill: "var(--muted-foreground)",
                  fontSize: 11,
                  offset: 12,
                }}
                x1={range.start}
                x2={range.end}
              />
            ))}
            {selectedAreaRanges.map((range) => (
              <ReferenceArea
                key={`${range.start}-${range.end}`}
                fill="var(--chart-range)"
                fillOpacity={0.6}
                x1={range.start}
                x2={
                  data[range.endIndex + 1]
                    ? String(data[range.endIndex + 1][xAxisKey])
                    : range.end
                }
              />
            ))}
            <CartesianGrid vertical={false} stroke="var(--chart-grid)" />
            <XAxis
              axisLine={{
                stroke: "var(--chart-axis)",
                strokeWidth: 1,
              }}
              dataKey={xAxisKey}
              height={36}
              padding={{ left: 40, right: 40 }}
              reversed={isRTL}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) =>
                formatXAxis ? formatXAxis(String(value)) : String(value)
              }
              tickLine={false}
              tickMargin={12}
            />
            <YAxis
              axisLine={false}
              orientation={isRTL ? "right" : "left"}
              tickFormatter={(value) =>
                formatValue ? formatValue(Number(value)) : String(value)
              }
              tickLine={false}
              tickMargin={36}
              tick={{ fontSize: 12 }}
              width={48}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={formatValue}
                  labelFormatter={formatXAxis}
                />
              }
            />

            <Line
              dataKey={lineKey}
              dot={(props) => {
                const isSelected = selectedRangeKeys.has(
                  String(props.payload?.[xAxisKey])
                )

                return (
                  <circle
                    cx={props.cx}
                    cy={props.cy}
                    fill={
                      isSelected
                        ? `var(--color-${lineKey})`
                        : "var(--background)"
                    }
                    r={4}
                    stroke={`var(--color-${lineKey})`}
                    strokeWidth={2}
                  />
                )
              }}
              activeDot={{ r: 6 }}
              stroke={`var(--color-${lineKey})`}
              strokeWidth={2.5}
              type="linear"
              isAnimationActive={isAnimationActive}
            >
              {showValueLabels && (
                <LabelList
                  dataKey={lineKey}
                  fill="currentColor"
                  formatter={(value) =>
                    formatValue ? formatValue(Number(value)) : value
                  }
                  fontSize={12}
                  className={cn(isScrollableOnMobile && "max-sm:hidden")}
                  offset={12}
                  position="top"
                />
              )}
            </Line>
          </LineChart>
        </ChartContainer>
      </div>
    </div>
  )
}

export type { AppLineChartProps, ChartDatum }
export { AppLineChart }
export default AppLineChart

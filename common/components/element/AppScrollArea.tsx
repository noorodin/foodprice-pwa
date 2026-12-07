"use client"

import type * as React from "react"

import {
  ScrollArea,
  type ScrollAreaProps,
} from "@/common/components/basic/scroll-area"

type AppScrollAreaProps = Omit<ScrollAreaProps, "scrollbarOrientation"> & {
  height?: number | string
  maxHeight?: number | string
  orientation?: "vertical" | "horizontal" | "both"
  scrollbarType?: React.ComponentProps<typeof ScrollArea>["type"]
}

function AppScrollArea({
  height,
  maxHeight,
  orientation = "vertical",
  scrollbarType,
  style,
  ...props
}: AppScrollAreaProps) {
  return (
    <ScrollArea
      scrollbarOrientation={orientation}
      style={{ height, maxHeight, ...style }}
      type={scrollbarType}
      {...props}
    />
  )
}

export type { AppScrollAreaProps }
export { AppScrollArea }
export default AppScrollArea

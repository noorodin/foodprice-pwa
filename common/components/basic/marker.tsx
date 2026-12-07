import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/common/lib/utils"

const markerVariants = cva(
  "flex w-full items-center gap-3 text-sm before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border",
  {
    variants: {
      align: {
        start: "before:hidden",
        center: "",
        end: "after:hidden",
        left: "ltr:before:hidden rtl:after:hidden",
        right: "ltr:after:hidden rtl:before:hidden",
      },
    },
    defaultVariants: { align: "center" },
  }
)

const markerContentVariants = cva(
  "inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium",
  {
    variants: {
      variant: {
        default: "bg-muted text-muted-foreground",
        muted: "px-0 text-muted-foreground",
        outline: "border bg-background text-foreground",
        status: "bg-primary text-primary-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        info: "bg-info text-info-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
)

function Marker({
  className,
  align,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof markerVariants>) {
  return (
    <div
      data-slot="marker"
      className={cn(markerVariants({ align }), className)}
      {...props}
    />
  )
}

function MarkerIcon({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="marker-icon"
      aria-hidden="true"
      className={cn(
        "flex size-3.5 shrink-0 items-center justify-center",
        className
      )}
      {...props}
    />
  )
}

function MarkerContent({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof markerContentVariants>) {
  return (
    <span
      data-slot="marker-content"
      className={cn(markerContentVariants({ variant }), className)}
      {...props}
    />
  )
}

export {
  Marker,
  MarkerContent,
  MarkerIcon,
  markerContentVariants,
  markerVariants,
}

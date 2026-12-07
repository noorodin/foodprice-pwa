import type { ComponentProps, ReactNode } from "react"

import {
  Marker,
  MarkerContent,
  MarkerIcon,
} from "@/common/components/basic/marker"

type AppMarkerVariant = NonNullable<
  ComponentProps<typeof MarkerContent>["variant"]
>
type AppMarkerAlign = NonNullable<ComponentProps<typeof Marker>["align"]>

type AppMarkerProps = Omit<ComponentProps<typeof Marker>, "children"> & {
  label?: ReactNode
  children?: ReactNode
  icon?: ReactNode
  variant?: AppMarkerVariant
  align?: AppMarkerAlign
  contentClassName?: ComponentProps<typeof MarkerContent>["className"]
}

function AppMarker({
  label,
  children,
  icon,
  variant = "default",
  align = "center",
  contentClassName,
  ...props
}: AppMarkerProps) {
  const content = children ?? label

  return (
    <Marker align={align} {...props}>
      {content && (
        <MarkerContent variant={variant} className={contentClassName}>
          {icon && <MarkerIcon>{icon}</MarkerIcon>}
          {content}
        </MarkerContent>
      )}
    </Marker>
  )
}

export type { AppMarkerAlign, AppMarkerProps, AppMarkerVariant }
export { AppMarker }
export default AppMarker

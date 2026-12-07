import type { ComponentProps, ReactNode } from "react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/common/components/basic/avatar"

type AppAvatarProps = Omit<ComponentProps<typeof Avatar>, "children"> & {
  src?: string
  alt: string
  fallback?: ReactNode
  imageClassName?: string
  fallbackClassName?: string
}

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 1)
    .map((part) => part.charAt(0))
    .join(" ")
    .toUpperCase()
}

function AppAvatar({
  src,
  alt,
  fallback,
  imageClassName,
  fallbackClassName,
  ...props
}: AppAvatarProps) {
  return (
    <Avatar {...props}>
      {src && <AvatarImage src={src} alt={alt} className={imageClassName} />}
      <AvatarFallback className={fallbackClassName}>
        {fallback ?? getInitials(alt)}
      </AvatarFallback>
    </Avatar>
  )
}

export type { AppAvatarProps }
export { AppAvatar }
export default AppAvatar

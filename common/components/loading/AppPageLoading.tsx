"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"

import { Spinner } from "@/common/components/basic/spinner"
import { cn } from "@/common/lib/utils"

type AppPageLoadingMode = "fullscreen" | "container"
type AppPageLoadingSize = "xs" | "sm" | "md" | "lg"
type AppPageLoadingIndicator = "spinner" | "logo"
type AppPageLoadingLogoAnimation = "pulse" | "glow" | "none"

export interface AppPageLoadingProps {
  /** Message to display below the loading indicator. */
  message?: string
  /** Full viewport or container fill mode. */
  mode?: AppPageLoadingMode
  /** Indicator type. Defaults to spinner for containers and logo for fullscreen. */
  indicator?: AppPageLoadingIndicator
  /** Animation applied to the logo. */
  logoAnimation?: AppPageLoadingLogoAnimation
  /** Optional indicator size. */
  size?: AppPageLoadingSize
  /** Path to the brand logo in the public directory. */
  logoSrc?: string
  /** Display a translucent overlay that keeps the background content visible. */
  overlay?: boolean
  /** Additional CSS class names. */
  className?: string
}

const spinnerSizeClasses: Record<AppPageLoadingSize, string> = {
  xs: "size-4",
  sm: "size-5",
  md: "size-6",
  lg: "size-8",
}

const logoSizeClasses: Record<AppPageLoadingSize, string> = {
  xs: "w-12",
  sm: "w-16",
  md: "w-20",
  lg: "w-28",
}

function AppPageLoading({
  message,
  mode = "container",
  indicator = "spinner",
  logoAnimation = "pulse",
  size = "sm",
  logoSrc = "/images/main_logo.svg",
  overlay = false,
  className,
}: AppPageLoadingProps) {
  const t = useTranslations("PageLoading")
  const loadingMessage = message ?? t("message")
  const showsLogo = indicator === "logo"
  const logoAnimationClass =
    logoAnimation === "pulse" ? "animate-pulse" : undefined

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex w-full flex-col items-center justify-center gap-4 p-4 text-center",
        overlay ? "bg-background/90" : "bg-background",
        mode === "fullscreen" ? "fixed inset-0 z-50 h-dvh" : "h-full min-h-75",
        className
      )}
    >
      {showsLogo ? (
        <div className="relative isolate flex items-center justify-center">
          {logoAnimation === "glow" ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 -z-10 animate-pulse rounded-full bg-primary/20 blur-xl"
            />
          ) : null}
          <Image
            src={logoSrc}
            alt={t("logoAlt")}
            width={89}
            height={57}
            preload
            className={cn("h-auto", logoSizeClasses[size], logoAnimationClass)}
          />
        </div>
      ) : (
        <Spinner
          aria-hidden="true"
          className={cn("text-primary", spinnerSizeClasses[size])}
        />
      )}

      <span className="text-sm text-muted-foreground">{loadingMessage}</span>
    </div>
  )
}

export type {
  AppPageLoadingIndicator,
  AppPageLoadingLogoAnimation,
  AppPageLoadingMode,
  AppPageLoadingSize,
}
export { AppPageLoading }
export default AppPageLoading

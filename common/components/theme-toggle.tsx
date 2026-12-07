"use client"

import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { useTranslations } from "next-intl"

import AppButton from "@/common/components/element/AppButton"
import { AppTooltip } from "@/common/components/element/AppTooltip"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const t = useTranslations("Common.theme")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const animationFrame = window.requestAnimationFrame(() => setMounted(true))

    return () => window.cancelAnimationFrame(animationFrame)
  }, [])

  if (!mounted) {
    return (
      <AppButton
        type="button"
        variant="outline"
        size="icon"
        className="size-9"
        aria-label={t("loading")}
        aria-busy="true"
        disabled
      >
        <span className="size-4 rounded-full bg-muted" />
      </AppButton>
    )
  }

  const isDark = resolvedTheme === "dark"
  const nextTheme = isDark ? "light" : "dark"
  const switchToTheme = t("switchTo", { theme: t(nextTheme) })

  return (
    <AppTooltip content={switchToTheme}>
      <AppButton
        type="button"
        variant="outline"
        size="icon"
        className="size-9"
        onClick={() => setTheme(nextTheme)}
        aria-label={switchToTheme}
      >
        {isDark ? (
          <Sun className="size-4" aria-hidden="true" />
        ) : (
          <Moon className="size-4" aria-hidden="true" />
        )}
      </AppButton>
    </AppTooltip>
  )
}

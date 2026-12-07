export const SUPPORTED_LOCALES = ["fa", "en"] as const
export const DEFAULT_LOCALE = "fa"

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

const RTL_LOCALES = new Set([
  "ar",
  "fa",
  "ur",
  "ur-PK",
  "he",
  "dv",
  "ps",
  "syr",
  "ckb",
])

export function isSupportedLocale(
  locale: string | undefined
): locale is SupportedLocale {
  return (
    typeof locale === "string" &&
    SUPPORTED_LOCALES.includes(locale as SupportedLocale)
  )
}

export function isRtlLocale(locale: string): boolean {
  const lang = locale.split("-")[0]
  return RTL_LOCALES.has(lang)
}

export function getDirection(locale: string): "rtl" | "ltr" {
  return isRtlLocale(locale) ? "rtl" : "ltr"
}

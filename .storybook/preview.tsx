import type { Preview } from "@storybook/nextjs-vite"
import { NextIntlClientProvider } from "next-intl"
import { type ReactNode, useEffect } from "react"

import "../app/globals.css"
import { ThemeProvider } from "../common/components/theme-provider"
import { TooltipProvider } from "../common/components/basic/tooltip"
import { iranYekan } from "../common/fonts"
import baseEnMessages from "../messages/en.json"
import baseFaMessages from "../messages/fa.json"
import mockEnMessages from "./mocks/messages/en.json"
import mockFaMessages from "./mocks/messages/fa.json"

const messagesMap = {
  fa: { ...baseFaMessages, ...mockFaMessages },
  en: { ...baseEnMessages, ...mockEnMessages },
}

type StorybookRootProps = {
  children: ReactNode
  direction: "ltr" | "rtl"
  locale: "en" | "fa"
}

function StorybookRoot({ children, direction, locale }: StorybookRootProps) {
  useEffect(() => {
    const root = document.documentElement
    const fontClassNames = [iranYekan.variable, iranYekan.className]

    root.dir = direction
    root.lang = locale

    if (locale === "fa") {
      root.classList.add(...fontClassNames)
    } else {
      root.classList.remove(...fontClassNames)
    }

    return () => root.classList.remove(...fontClassNames)
  }, [direction, locale])

  return <>{children}</>
}

const preview: Preview = {
  parameters: {
    a11y: {
      context: {
        exclude: [
          "[data-radix-focus-guard]",
          "[data-input-otp]",
          "[data-slot='input-otp-slot']",
        ],
      },
    },
  },
  globalTypes: {
    direction: {
      description: "Text direction",
      toolbar: {
        icon: "globe",
        items: [
          { value: "rtl", title: "RTL" },
          { value: "ltr", title: "LTR" },
        ],
      },
    },
    locale: {
      description: "Locale",
      toolbar: {
        icon: "globe",
        items: [
          { value: "fa", title: "فارسی" },
          { value: "en", title: "English" },
        ],
        dynamicTitle: true,
      },
    },
    theme: {
      description: "Color theme",
      toolbar: {
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { direction: "rtl", locale: "fa", theme: "light" },
  decorators: [
    (Story, context) => {
      const locale = context.globals.locale === "en" ? "en" : "fa"
      const direction = context.globals.direction === "ltr" ? "ltr" : "rtl"

      return (
        <StorybookRoot direction={direction} locale={locale}>
          <NextIntlClientProvider
            locale={locale}
            messages={messagesMap[locale]}
          >
            <ThemeProvider
              forcedTheme={context.globals.theme}
              enableSystem={false}
            >
              <TooltipProvider delayDuration={200}>
                <div
                  dir={direction}
                  className="min-h-screen bg-background p-6 font-sans text-foreground"
                >
                  <Story />
                </div>
              </TooltipProvider>
            </ThemeProvider>
          </NextIntlClientProvider>
        </StorybookRoot>
      )
    },
  ],
}

export default preview

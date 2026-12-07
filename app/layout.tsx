import type { Metadata } from "next"
import { Geist } from "next/font/google"
import { getLocale, getMessages } from "next-intl/server"
import { NextIntlClientProvider } from "next-intl"

import "./globals.css"
import { ThemeProvider } from "@/common/components/theme-provider"
import { ThemeToggle } from "@/common/components/theme-toggle"
import { Toaster } from "@/common/components/basic/sonner"
import { TooltipProvider } from "@/common/components/basic/tooltip"
import { iranYekan } from "@/common/fonts"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"
import QueryProvider from "@/common/providers/query-provider"
import { SITE_DESCRIPTION, SITE_NAME } from "@/common/constants/site"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale()
  const messages = await getMessages({ locale })

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      suppressHydrationWarning
      className={cn("antialiased", iranYekan.variable, geist.variable)}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider>
            <TooltipProvider delayDuration={200}>
              <QueryProvider>
                <div className="fixed end-4 top-4 z-50">
                  <ThemeToggle />
                </div>
                {children}
              </QueryProvider>
            </TooltipProvider>
          </ThemeProvider>
          <Toaster position="bottom-right" richColors />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

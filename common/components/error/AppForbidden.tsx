"use client"

import { ShieldAlert } from "lucide-react"
import { useRouter } from "next/navigation"
import { useTranslations } from "next-intl"

import AppButton from "@/common/components/element/AppButton"

export function AppForbidden() {
  const router = useRouter()
  const t = useTranslations("Errors")

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section
        aria-labelledby="forbidden-title"
        className="flex max-w-md flex-col items-center gap-5 text-center"
      >
        <ShieldAlert aria-hidden="true" className="size-16 text-destructive" />
        <div className="space-y-2">
          <h1 id="forbidden-title" className="text-2xl font-semibold">
            {t("forbiddenTitle")}
          </h1>
          <p className="text-muted-foreground">{t("forbiddenDescription")}</p>
        </div>
        <AppButton content={t("backToHome")} onClick={() => router.push("/")} />
      </section>
    </main>
  )
}

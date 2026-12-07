"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"

import { redirectLoadingEvent } from "@/common/lib/redirect-loading"

import { AppPageLoading } from "./AppPageLoading"

function AppRedirectLoading() {
  const [isRedirecting, setIsRedirecting] = useState(false)
  const t = useTranslations("Errors")

  useEffect(() => {
    const handleRedirectLoading = () => setIsRedirecting(true)

    window.addEventListener(redirectLoadingEvent, handleRedirectLoading)

    return () => {
      window.removeEventListener(redirectLoadingEvent, handleRedirectLoading)
    }
  }, [])

  if (!isRedirecting) {
    return null
  }

  return (
    <AppPageLoading
      mode="fullscreen"
      indicator="logo"
      overlay
      message={t("redirect")}
    />
  )
}

export { AppRedirectLoading }

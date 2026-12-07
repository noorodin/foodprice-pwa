"use client"

import { TriangleAlert } from "lucide-react"

import { Button } from "@/common/components/basic/button"

type ErrorFallbackViewProps = {
  title: string
  description: string
  retryLabel: string
  onRetry: () => void
}

export function ErrorFallbackView({
  title,
  description,
  retryLabel,
  onRetry,
}: ErrorFallbackViewProps) {
  return (
    <section
      role="alert"
      className="flex min-h-64 flex-1 flex-col items-center justify-center rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center text-foreground shadow-sm"
    >
      <TriangleAlert
        className="mb-3 size-8 text-destructive"
        aria-hidden="true"
      />
      <h2 className="text-base font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      <Button type="button" className="mt-5" onClick={onRetry}>
        {retryLabel}
      </Button>
    </section>
  )
}

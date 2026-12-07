"use client"

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { useTranslations } from "next-intl"
import { useState } from "react"
import { toast } from "sonner"

import { getHttpErrorStatus, isServerError } from "@/common/utils/http-error"

export default function QueryProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const t = useTranslations("Errors")
  const [queryClient] = useState(
    () =>
      new QueryClient({
        queryCache: new QueryCache({
          onError: (error) => {
            if (isServerError(error)) {
              toast.error(t("serverError"))
            }
          },
        }),
        mutationCache: new MutationCache({
          onError: (error) => {
            if (isServerError(error)) {
              toast.error(t("serverError"))
            }
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: (failureCount, error) => {
              const status = getHttpErrorStatus(error)
              if (status === 401 || status === 403 || status === 404) {
                return false
              }

              return failureCount < 1
            },
          },
          mutations: {
            retry: (failureCount, error) => {
              const status = getHttpErrorStatus(error)
              if (status === 401 || status === 403 || status === 404) {
                return false
              }

              return failureCount < 1
            },
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  )
}

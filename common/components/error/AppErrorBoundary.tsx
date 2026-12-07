"use client"

import type { ErrorInfo, ReactNode } from "react"
import { Component } from "react"
import { useTranslations } from "next-intl"

import { ErrorFallbackView } from "@/common/components/error/ErrorFallbackView"

type ErrorBoundaryMessages = {
  title: string
  description: string
  retry: string
}

type AppErrorBoundaryProps = {
  children: ReactNode
  onError?: (error: Error, errorInfo: ErrorInfo) => void
}

type ErrorBoundaryProps = AppErrorBoundaryProps & {
  messages: ErrorBoundaryMessages
}

type ErrorBoundaryState = {
  hasError: boolean
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (process.env.NODE_ENV === "development") {
      console.error("Dashboard content error", error, errorInfo.componentStack)
    }

    this.props.onError?.(error, errorInfo)
  }

  private handleRetry = () => {
    this.setState({ hasError: false })
  }

  render() {
    const { children, messages } = this.props

    if (!this.state.hasError) return children

    return (
      <ErrorFallbackView
        title={messages.title}
        description={messages.description}
        retryLabel={messages.retry}
        onRetry={this.handleRetry}
      />
    )
  }
}

export function AppErrorBoundary({ children, onError }: AppErrorBoundaryProps) {
  const t = useTranslations("ErrorBoundary")

  return (
    <ErrorBoundary
      messages={{
        title: t("title"),
        description: t("description"),
        retry: t("retry"),
      }}
      onError={onError}
    >
      {children}
    </ErrorBoundary>
  )
}

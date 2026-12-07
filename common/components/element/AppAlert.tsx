import type { ComponentProps, ReactNode } from "react"
import {
  CheckCircle2Icon,
  CircleAlertIcon,
  InfoIcon,
  TriangleAlertIcon,
  XCircleIcon,
} from "lucide-react"

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/common/components/basic/alert"
import { cn } from "@/common/lib/utils"
import AppSeparator from "./AppSeparator"

type AppAlertVariant = NonNullable<ComponentProps<typeof Alert>["variant"]>

type AppAlertProps = Omit<ComponentProps<typeof Alert>, "children"> & {
  title?: ReactNode
  description?: ReactNode
  separator?: ReactNode
  messageStart?: ReactNode
  highlightedMessage?: ReactNode
  messageEnd?: ReactNode
  link?: ReactNode
  icon?: ReactNode | false
  children?: ReactNode
}

const variantIcons: Record<AppAlertVariant, typeof InfoIcon> = {
  default: InfoIcon,
  destructive: XCircleIcon,
  success: CheckCircle2Icon,
  warning: TriangleAlertIcon,
  pending: CircleAlertIcon,
  info: CircleAlertIcon,
}

const inlineVariantClasses: Record<AppAlertVariant, string> = {
  default: "bg-card [&>svg]:text-primary",
  destructive: "bg-destructive-muted [&>svg]:text-destructive",
  success: "bg-success-muted [&>svg]:text-success",
  warning: "bg-warning-muted [&>svg]:text-warning",
  pending: "bg-pending-muted [&>svg]:text-pending",
  info: "bg-info-muted [&>svg]:text-info",
}

const separatorVariantClasses: Record<AppAlertVariant, string> = {
  default: "border-primary",
  destructive: "border-destructive",
  success: "border-success",
  warning: "border-warning",
  pending: "border-pending",
  info: "border-info",
}

const highlightedMessageClasses: Record<AppAlertVariant, string> = {
  default: "text-primary",
  destructive: "text-destructive",
  success: "text-success",
  warning: "text-warning",
  pending: "text-pending",
  info: "text-info",
}

function AppAlert({
  title,
  description,
  separator,
  messageStart,
  highlightedMessage,
  messageEnd,
  link,
  icon,
  children,
  variant,
  className,
  ...props
}: AppAlertProps) {
  const resolvedVariant = variant ?? "default"
  const Icon = variantIcons[resolvedVariant]
  const resolvedIcon = icon === undefined ? <Icon /> : icon
  const content = description ?? children
  const hasInlineContent = Boolean(
    separator || messageStart || highlightedMessage || messageEnd || link
  )

  return (
    <Alert
      variant={resolvedVariant}
      className={cn(
        "flex items-start",
        hasInlineContent ? "" : "ps-4! pe-2!",
        hasInlineContent && "border-0 px-4 py-4 text-foreground [&>svg]:size-5",
        hasInlineContent && inlineVariantClasses[resolvedVariant],
        className
      )}
      {...props}
    >
      {hasInlineContent && (
        <AppSeparator
          orientation="vertical"
          className={cn(
            "mx-0 min-h-6 border-2",
            separatorVariantClasses[resolvedVariant]
          )}
        />
      )}
      {resolvedIcon}
      {hasInlineContent ? (
        <AlertTitle className="line-clamp-none flex w-full min-w-0 flex-col flex-wrap items-center justify-between gap-x-2 gap-y-1 text-foreground! lg:flex-row">
          <section className="flex gap-1.5">
            <span>{title}</span>
            {separator && (
              <span aria-hidden="true" className="font-semibold">
                {separator}
              </span>
            )}
            <div className="flex flex-col text-start lg:flex-row lg:gap-1.5">
              {messageStart && <span>{messageStart}</span>}
              {highlightedMessage && (
                <span
                  className={cn(
                    "font-semibold",
                    highlightedMessageClasses[resolvedVariant]
                  )}
                >
                  {highlightedMessage}
                </span>
              )}
              {messageEnd && <span>{messageEnd}</span>}
            </div>
          </section>
          {link && (
            <span className="ms-auto mt-4 shrink-0 text-app-link lg:mt-0 [&_a]:font-medium">
              {link}
            </span>
          )}
        </AlertTitle>
      ) : (
        <div className="flex flex-col gap-0.5">
          {title && <AlertTitle className="font-medium!">{title}</AlertTitle>}
          {content && (
            <AlertDescription className="text-xs">{content}</AlertDescription>
          )}
        </div>
      )}
    </Alert>
  )
}

export type { AppAlertProps, AppAlertVariant }
export { AppAlert }
export default AppAlert

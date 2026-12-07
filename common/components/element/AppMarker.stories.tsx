import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Bell, CircleCheck, MessageCircleMore } from "lucide-react"
import { useTranslations } from "next-intl"

import { Spinner } from "@/common/components/basic/spinner"

import AppMarker, { type AppMarkerVariant } from "./AppMarker"

const variants = [
  "default",
  "muted",
  "outline",
  "status",
  "success",
  "warning",
  "destructive",
  "info",
] as const satisfies readonly AppMarkerVariant[]

function DefaultStory() {
  const t = useTranslations("Marker")

  return <AppMarker label={t("systemMessage")} />
}

function WithIconStory() {
  const t = useTranslations("Marker")

  return <AppMarker icon={<Bell />} label={t("notification")} variant="info" />
}

function StatusRoleStory() {
  const t = useTranslations("Marker")

  return (
    <AppMarker role="status" icon={<Spinner />} contentClassName="shimmer">
      {t("thinking")}
    </AppMarker>
  )
}

function VariantsStory() {
  const t = useTranslations("Marker")

  return (
    <div className="grid w-full max-w-2xl gap-4">
      {variants.map((variant) => (
        <AppMarker
          key={variant}
          variant={variant}
          label={t(`variants.${variant}`)}
        />
      ))}
    </div>
  )
}

function AlignmentsStory() {
  const t = useTranslations("Marker")

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <AppMarker align="start" label={t("alignments.start")} />
      <AppMarker align="center" label={t("alignments.center")} />
      <AppMarker align="end" label={t("alignments.end")} />
    </div>
  )
}

function ConversationStory() {
  const t = useTranslations("Marker")

  return (
    <div className="grid w-full max-w-2xl gap-5">
      <AppMarker
        icon={<CircleCheck />}
        variant="outline"
        label={t("dateSeparator")}
      />
      <AppMarker
        icon={<MessageCircleMore />}
        variant="status"
        label={t("unreadSeparator")}
      />
    </div>
  )
}

const meta = {
  title: "Elements/AppMarker",
  component: AppMarker,
} satisfies Meta<typeof AppMarker>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <DefaultStory /> }
export const WithIcon: Story = { render: () => <WithIconStory /> }
export const StatusRole: Story = { render: () => <StatusRoleStory /> }
export const Variants: Story = { render: () => <VariantsStory /> }
export const Alignments: Story = { render: () => <AlignmentsStory /> }
export const ConversationSeparators: Story = {
  render: () => <ConversationStory />,
}

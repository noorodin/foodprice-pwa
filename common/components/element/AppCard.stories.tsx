import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppBadge from "./AppBadge"
import AppButton from "./AppButton"
import AppCard from "./AppCard"
import {
  ArrowBigLeft,
  BackpackIcon,
  DownloadIcon,
  MoreHorizontal,
} from "lucide-react"

function AppCardStory() {
  const t = useTranslations("Storybook")

  return (
    <AppCard
      className="w-full max-w-sm"
      title={t("sampleCardTitle")}
      description={t("appAlert.variants.info.description")}
      footer={<AppButton>{t("button.continue")}</AppButton>}
    >
      {t("appAlert.variants.warning.description")}
    </AppCard>
  )
}

function DetailedAppCardStory() {
  const t = useTranslations("Storybook")

  return (
    <AppCard
      className="w-full max-w-md"
      title={t("appAlert.variants.warning.title")}
      description={t("appAlert.variants.warning.description")}
      action={
        <AppButton icon={DownloadIcon} variant="outline" size="sm">
          {t("button.download")}
        </AppButton>
      }
      footer={
        <div className="flex w-full items-center justify-between gap-3">
          <AppBadge variant="warning">
            {t("appAlert.variants.warning.title")}
          </AppBadge>
          <AppButton>{t("button.continue")}</AppButton>
        </div>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-muted p-3">
          <p className="text-muted-foreground">
            {t("appAlert.variants.info.title")}
          </p>
          <p className="mt-1 font-medium">
            {t("appAlert.variants.info.description")}
          </p>
        </div>
        <div className="rounded-lg bg-muted p-3">
          <p className="text-muted-foreground">
            {t("appAlert.variants.success.title")}
          </p>
          <p className="mt-1 font-medium">
            {t("appAlert.variants.success.description")}
          </p>
        </div>
      </div>
    </AppCard>
  )
}

const meta = {
  title: "Elements/AppCard",
  component: AppCard,
  args: { children: "" },
} satisfies Meta<typeof AppCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <AppCardStory /> }

export const WithFooterAndAction: Story = {
  render: () => <DetailedAppCardStory />,
}

export const Loading: Story = {
  render: () => {
    const t = useTranslations("Storybook.card")
    return (
      <AppCard className="w-full max-w-sm" title={t("title")} loading>
        {t("content")}
      </AppCard>
    )
  },
}

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppSeparator from "./AppSeparator"

function HorizontalDefaultStory() {
  const t = useTranslations("Common.separator")

  return (
    <div className="w-full max-w-md">
      <div>{t("sectionA")}</div>
      <AppSeparator />
      <div>{t("sectionB")}</div>
    </div>
  )
}

function HorizontalWithSpacingStory() {
  const t = useTranslations("Common.separator")

  return (
    <div className="w-full max-w-md">
      <div>{t("sectionA")}</div>
      <AppSeparator spacing="md" />
      <div>{t("sectionB")}</div>
    </div>
  )
}

function VerticalInRowStory() {
  const t = useTranslations("Common.separator")

  return (
    <div className="flex h-12 items-center">
      <span>{t("sectionA")}</span>
      <AppSeparator orientation="vertical" spacing="md" />
      <span>{t("sectionB")}</span>
      <AppSeparator orientation="vertical" spacing="md" />
      <span>{t("vertical")}</span>
    </div>
  )
}

const meta = {
  title: "Elements/AppSeparator",
  component: AppSeparator,
} satisfies Meta<typeof AppSeparator>

export default meta
type Story = StoryObj<typeof meta>

export const HorizontalDefault: Story = {
  render: () => <HorizontalDefaultStory />,
}

export const HorizontalWithSpacing: Story = {
  render: () => <HorizontalWithSpacingStory />,
}

export const VerticalInRow: Story = {
  render: () => <VerticalInRowStory />,
}

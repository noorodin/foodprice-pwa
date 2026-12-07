import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"

import AppButton from "./AppButton"
import AppCard from "./AppCard"
import AppProgress from "./AppProgress"

function InteractiveProgressStory() {
  const t = useTranslations("Common.progress")
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (value >= 100) return

    const interval = window.setInterval(() => {
      setValue((currentValue) => Math.min(currentValue + 1, 100))
    }, 75)

    return () => window.clearInterval(interval)
  }, [value])

  return (
    <div className="grid w-full max-w-md gap-4">
      <AppProgress
        value={value}
        label={value === 100 ? t("completed") : t("fileUploading")}
        description={t("fileName")}
        showValue
      />
      <div>
        <AppButton onClick={() => setValue(0)}>{t("restart")}</AppButton>
      </div>
    </div>
  )
}

function FileUploadCardStory() {
  const t = useTranslations("Common.progress")
  const value = 7.2

  return (
    <AppCard className="w-full max-w-sm" title={t("fileUploading")}>
      <AppProgress
        value={value}
        max={10}
        label={t("fileUploading")}
        description={t("fileName")}
        showValue
        variant="default"
      />
    </AppCard>
  )
}

function QuotaUsageAutoVariantStory() {
  const t = useTranslations("Common.progress")

  return (
    <div className="grid w-full max-w-md gap-4">
      {[40, 80, 95].map((value) => (
        <AppProgress
          key={value}
          value={value}
          label={t("storageQuotaUsage")}
          description={t("storageUsed")}
          showValue
          variant="auto"
        />
      ))}
    </div>
  )
}

function IndeterminateProgressStory() {
  const t = useTranslations("Common.progress")

  return (
    <AppProgress
      className="w-full max-w-md"
      value={undefined}
      label={t("fileUploading")}
      description={t("indeterminate")}
      aria-label={t("indeterminate")}
    />
  )
}

function SizesStory() {
  const t = useTranslations("Common.progress")

  return (
    <div className="grid w-full max-w-md gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <AppProgress
          key={size}
          value={60}
          label={t("fileUploading")}
          showValue
          size={size}
        />
      ))}
    </div>
  )
}

const meta = {
  title: "Elements/AppProgress",
  component: AppProgress,
  args: { value: 60 },
} satisfies Meta<typeof AppProgress>

export default meta
type Story = StoryObj<typeof meta>

export const InteractiveSimulation: Story = {
  render: () => <InteractiveProgressStory />,
}

export const FileUploadCard: Story = {
  render: () => <FileUploadCardStory />,
}

export const QuotaUsageAutoVariant: Story = {
  render: () => <QuotaUsageAutoVariantStory />,
}

export const Indeterminate: Story = {
  render: () => <IndeterminateProgressStory />,
}

export const Sizes: Story = {
  render: () => <SizesStory />,
}

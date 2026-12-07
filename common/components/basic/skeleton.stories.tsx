import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppSkeleton from "../element/AppSkeleton"

function CardLoadingStory() {
  const t = useTranslations("Storybook.skeleton")

  return (
    <div className="w-full max-w-sm space-y-3 rounded-lg border p-4">
      <AppSkeleton className="h-5 w-32" />
      <AppSkeleton className="h-8 w-48" />
      <AppSkeleton className="h-4 w-full" />
      <AppSkeleton className="h-4 w-4/5" />
      <span className="sr-only">{t("cardLoading")}</span>
    </div>
  )
}

const meta = {
  title: "Elements/AppSkeleton",
  component: AppSkeleton,
} satisfies Meta<typeof AppSkeleton>

export default meta
type Story = StoryObj<typeof meta>

export const Shapes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <AppSkeleton className="size-12 rounded-full" />
      <AppSkeleton className="h-4 w-48" />
      <AppSkeleton className="h-8 w-16" />
    </div>
  ),
}

export const CardLoading: Story = { render: () => <CardLoadingStory /> }

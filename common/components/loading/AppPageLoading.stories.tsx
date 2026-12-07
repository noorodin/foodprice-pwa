import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppPageLoading from "./AppPageLoading"

function WithMessageStory() {
  const t = useTranslations("Storybook.pageLoading")

  return <AppPageLoading mode="fullscreen" message={t("withMessage")} />
}

const meta = {
  title: "Loading/AppPageLoading",
  component: AppPageLoading,
} satisfies Meta<typeof AppPageLoading>

export default meta
type Story = StoryObj<typeof meta>

export const FullscreenAnimatedLogo: Story = {
  render: () => (
    <AppPageLoading mode="fullscreen" indicator="logo" logoAnimation="pulse" />
  ),
}

export const LogoWithGlow: Story = {
  render: () => (
    <AppPageLoading mode="fullscreen" indicator="logo" logoAnimation="glow" />
  ),
}

export const ContainerSpinner: Story = {
  render: () => <AppPageLoading mode="container" indicator="spinner" />,
}

export const WithMessage: Story = {
  render: () => <WithMessageStory />,
}

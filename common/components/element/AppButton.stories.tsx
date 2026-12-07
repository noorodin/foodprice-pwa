import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Download } from "lucide-react"
import { useTranslations } from "next-intl"

import AppButton from "./AppButton"

const variants = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "destructive",
  "link",
] as const

const textButtonSizes = ["xs", "sm", "default", "lg"] as const
const iconButtonSizes = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

function VariantsStory() {
  const t = useTranslations("Storybook.button")

  return (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <AppButton key={variant} variant={variant}>
          {t(`variants.${variant}`)}
        </AppButton>
      ))}
    </div>
  )
}

function SizesStory() {
  const t = useTranslations("Storybook.button")

  return (
    <div className="flex flex-wrap items-center gap-3">
      {textButtonSizes.map((size) => (
        <AppButton key={size} size={size}>
          {t(`sizes.${size}`)}
        </AppButton>
      ))}
      {iconButtonSizes.map((size) => (
        <AppButton
          key={size}
          size={size}
          icon={Download}
          aria-label={t(`sizes.${size}`)}
        />
      ))}
    </div>
  )
}

function IconStory() {
  const t = useTranslations("Storybook.button")
  return <AppButton icon={Download}>{t("download")}</AppButton>
}

function LoadingStory() {
  const t = useTranslations("Storybook.button")
  return <AppButton loading>{t("saving")}</AppButton>
}

function DisabledStory() {
  const t = useTranslations("Storybook.button")
  return <AppButton disabled>{t("continue")}</AppButton>
}

const meta = {
  title: "Elements/AppButton",
  component: AppButton,
} satisfies Meta<typeof AppButton>

export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = { render: () => <VariantsStory /> }
export const Sizes: Story = { render: () => <SizesStory /> }
export const WithIcon: Story = { render: () => <IconStory /> }
export const Loading: Story = { render: () => <LoadingStory /> }
export const Disabled: Story = { render: () => <DisabledStory /> }

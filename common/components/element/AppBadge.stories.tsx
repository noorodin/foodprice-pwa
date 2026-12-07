import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Check, Droplets, Flame, Zap } from "lucide-react"
import { useTranslations } from "next-intl"

import AppBadge, { type AppBadgeVariant } from "./AppBadge"

const variants = [
  "default",
  "secondary",
  "success",
  "destructive",
  "warning",
  "info",
  "outline",
  "electricity",
  "gas",
  "water",
] as const satisfies readonly AppBadgeVariant[]

function VariantsStory() {
  const t = useTranslations("Storybook.badge")

  return (
    <div className="flex flex-wrap items-center gap-3">
      {variants.map((variant) => (
        <AppBadge key={variant} variant={variant}>
          {t(`variants.${variant}`)}
        </AppBadge>
      ))}
    </div>
  )
}

function SizesStory() {
  const t = useTranslations("Storybook.badge")

  return (
    <div className="flex flex-wrap items-center gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <AppBadge key={size} variant="info" size={size}>
          {t(`sizes.${size}`)}
        </AppBadge>
      ))}
    </div>
  )
}

function ExamplesStory() {
  const t = useTranslations("Storybook.badge")

  return (
    <div className="flex flex-wrap items-center gap-3">
      <AppBadge variant="success">
        <Check />
        {t("examples.active")}
      </AppBadge>
      <AppBadge variant="electricity">
        <Zap />
        {t("examples.electricity")}
      </AppBadge>
      <AppBadge variant="gas">
        <Flame />
        {t("examples.gas")}
      </AppBadge>
      <AppBadge variant="water">
        <Droplets />
        {t("examples.water")}
      </AppBadge>
    </div>
  )
}

const meta = {
  title: "Elements/AppBadge",
  component: AppBadge,
  args: { children: "" },
} satisfies Meta<typeof AppBadge>

export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = { render: () => <VariantsStory /> }
export const Sizes: Story = { render: () => <SizesStory /> }
export const Examples: Story = { render: () => <ExamplesStory /> }

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { TriangleAlertIcon } from "lucide-react"
import { useTranslations } from "next-intl"

import AppAlert, { type AppAlertVariant } from "./AppAlert"
import Link from "next/link"

const variants = [
  "default",
  "success",
  "warning",
  "info",
  "destructive",
] as const satisfies readonly AppAlertVariant[]

function VariantsStory() {
  const t = useTranslations("Storybook.appAlert")

  return (
    <div className="grid w-full max-w-2xl gap-3">
      {variants.map((variant) => (
        <AppAlert
          key={variant}
          variant={variant}
          title={t(`variants.${variant}.title`)}
          description={t(`variants.${variant}.description`)}
        />
      ))}
    </div>
  )
}

function ExpiringPermitStory() {
  const t = useTranslations("Storybook.appAlert.reference")

  return (
    <AppAlert
      variant="destructive"
      icon={<TriangleAlertIcon />}
      title={t("title")}
      separator={t("separator")}
      messageStart={t("messageStart")}
      highlightedMessage={t("highlightedMessage")}
      messageEnd={t("messageEnd")}
      link={<Link href="/calculator">{t("link")}</Link>}
    />
  )
}

const meta = {
  title: "Elements/AppAlert",
  component: AppAlert,
  args: {
    title: "",
  },
} satisfies Meta<typeof AppAlert>

export default meta
type Story = StoryObj<typeof meta>

export const Variants: Story = { render: () => <VariantsStory /> }

export const ExpiringPermit: Story = {
  render: () => <ExpiringPermitStory />,
}

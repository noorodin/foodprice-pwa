import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { DropletsIcon, TriangleAlertIcon, ZapIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import AppSummaryCard from "./AppSummaryCard"

const sampleDebtAmount = 3580000

function SummaryCardsStory() {
  const locale = useLocale()
  const t = useTranslations("DashboardSummary")
  const formattedDebtAmount = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(sampleDebtAmount)

  return (
    <section className="grid w-full gap-3 lg:grid-cols-2 xl:grid-cols-3">
      <AppSummaryCard
        title={t("electricity.title")}
        value={5}
        valueLabel={t("electricity.valueLabel")}
        icon={<ZapIcon />}
        iconVariant="warning"
      />
      <AppSummaryCard
        title={t("gas.title")}
        value={3}
        valueLabel={t("gas.valueLabel")}
        icon={<DropletsIcon />}
        iconVariant="info"
      />
      <AppSummaryCard
        title={t("unpaidBills.title")}
        value={3}
        valueLabel={t("unpaidBills.valueLabel")}
        supportingContent={
          <>
            {t("unpaidBills.totalLabel")} {formattedDebtAmount} {t("currency")}
          </>
        }
        icon={<TriangleAlertIcon />}
        iconVariant="destructive"
      />
    </section>
  )
}

const meta = {
  title: "Elements/AppSummaryCard",
  component: AppSummaryCard,
  args: { title: "", value: "", icon: null },
} satisfies Meta<typeof AppSummaryCard>

export default meta
type Story = StoryObj<typeof meta>

export const SummaryCards: Story = { render: () => <SummaryCardsStory /> }

export const Mobile: Story = {
  render: () => <SummaryCardsStory />,
  globals: { viewport: { value: "375-667" } },
}

export const Loading: Story = {
  render: () => (
    <section className="grid w-full gap-3 lg:grid-cols-2 xl:grid-cols-3">
      <AppSummaryCard title="" value="" icon={null} loading />
      <AppSummaryCard title="" value="" icon={null} loading />
      <AppSummaryCard title="" value="" icon={null} loading />
    </section>
  ),
}

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useLocale, useTranslations } from "next-intl"

import AppBadge from "./AppBadge"
import AppStateCard from "./AppStateCard"

const sampleDebtAmount = 2450000
const sampleSamaCode = "SM-1405-028421"

function StateCardsStory() {
  const locale = useLocale()
  const t = useTranslations("StateCard")
  const formattedDebtAmount = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(sampleDebtAmount)

  return (
    <section className="grid w-full grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
      <AppStateCard
        title={t("samaCode.title")}
        description={t("samaCode.description")}
      >
        {sampleSamaCode}
      </AppStateCard>
      <AppStateCard
        title={t("caseStatus.title")}
        description={t("caseStatus.description")}
      >
        <AppBadge variant="info">{t("caseStatus.active")}</AppBadge>
      </AppStateCard>
      <AppStateCard title={t("debt.title")} description={t("debt.description")}>
        <div className="flex items-baseline gap-1">
          <span className="text-[2rem] font-medium">{formattedDebtAmount}</span>
          <span className="text-sm text-muted-foreground">{t("currency")}</span>
        </div>
      </AppStateCard>
    </section>
  )
}

const meta = {
  title: "Elements/AppStateCard",
  component: AppStateCard,
  args: { title: "", children: "" },
} satisfies Meta<typeof AppStateCard>

export default meta
type Story = StoryObj<typeof meta>

export const StateCards: Story = { render: () => <StateCardsStory /> }

export const Mobile: Story = {
  render: () => <StateCardsStory />,
  globals: { viewport: { value: "375-667" } },
}

export const Loading: Story = {
  render: () => (
    <section className="grid w-full grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3">
      <AppStateCard title="" loading>
        {""}
      </AppStateCard>

      <AppStateCard title="" loading>
        {""}
      </AppStateCard>

      <AppStateCard title="" loading>
        {""}
      </AppStateCard>
    </section>
  ),
}

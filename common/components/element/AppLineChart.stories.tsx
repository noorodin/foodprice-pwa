import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppChartContainer from "./AppChartContainer"
import AppLineChart from "./AppLineChart"

function LineChartStory({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("Common.lineChart")
  const data = [
    { period: "1404-mehr", month: t("months.mehr"), value: 255 },
    { period: "1404-aban", month: t("months.aban"), value: 268 },
    { period: "1404-azar", month: t("months.azar"), value: 290 },
    { period: "1404-dey", month: t("months.dey"), value: 330 },
    { period: "1404-bahman", month: t("months.bahman"), value: 342 },
    { period: "1404-esfand", month: t("months.esfand"), value: 300 },
    { period: "1405-farvardin", month: t("months.farvardin"), value: 240 },
    { period: "1405-ordibehesht", month: t("months.ordibehesht"), value: 275 },
    { period: "1405-khordad", month: t("months.khordad"), value: 310 },
    { period: "1405-tir", month: t("months.tir"), value: 365 },
    { period: "1405-mordad", month: t("months.mordad"), value: 330 },
    { period: "1405-shahrivar", month: t("months.shahrivar"), value: 290 },
  ]

  const selectedRange = [
    { period: "1405-farvardin", month: t("months.farvardin"), value: 240 },
    { period: "1405-ordibehesht", month: t("months.ordibehesht"), value: 275 },
    { period: "1405-khordad", month: t("months.khordad"), value: 310 },
    { period: "1405-tir", month: t("months.tir"), value: 365 },
  ].map((item) => item.period)

  return (
    <AppChartContainer
      legendItems={[
        {
          color: "var(--chart-line)",
          label: t("seriesLabel"),
          marker: "line",
        },
        {
          color: "var(--chart-range)",
          label: t("selectedRangeLabel"),
          marker: "square",
        },
      ]}
      subtitle={t("subtitle")}
      title={t("title")}
    >
      <AppLineChart
        data={data}
        formatValue={(value) => t("value", { value })}
        formatXAxis={(period) =>
          data.find((item) => item.period === period)?.month ?? String(period)
        }
        height={compact ? 240 : 300}
        lineKey="value"
        mobileBehavior="scroll"
        selectedRange={selectedRange}
        seriesLabel={t("seriesLabel")}
        xAxisKey="period"
        yearRanges={[
          {
            start: "1404-mehr",
            end: "1404-esfand",
            label: t("years.1404"),
          },
          {
            start: "1405-farvardin",
            end: "1405-shahrivar",
            label: t("years.1405"),
          },
        ]}
      />
    </AppChartContainer>
  )
}

const meta = {
  title: "Elements/AppLineChart",
  component: AppLineChart,
  args: {
    data: [],
    lineKey: "",
    seriesLabel: "",
    xAxisKey: "",
  },
} satisfies Meta<typeof AppLineChart>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <LineChartStory />,
}

export const Compact: Story = {
  render: () => <LineChartStory compact />,
}

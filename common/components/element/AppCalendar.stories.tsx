import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppCalendar from "./AppCalendar"

const firstOfFarvardin = new Date(2026, 2, 21)
const fifthOfFarvardin = new Date(2026, 2, 25)
const tenthOfFarvardin = new Date(2026, 2, 30)

type CalendarState = "default" | "selected" | "range" | "multiple" | "error"

function CalendarStory({ state }: { state: CalendarState }) {
  const t = useTranslations("Storybook.calendar")

  if (state === "range") {
    return (
      <AppCalendar
        mode="range"
        defaultMonth={firstOfFarvardin}
        label={t("label")}
        selected={{ from: fifthOfFarvardin, to: tenthOfFarvardin }}
      />
    )
  }

  if (state === "multiple") {
    return (
      <AppCalendar
        mode="multiple"
        defaultMonth={firstOfFarvardin}
        label={t("label")}
        selected={[firstOfFarvardin, fifthOfFarvardin, tenthOfFarvardin]}
      />
    )
  }

  return (
    <AppCalendar
      mode="single"
      defaultMonth={firstOfFarvardin}
      label={t("label")}
      labelRequired={state === "error"}
      selected={state === "selected" ? fifthOfFarvardin : undefined}
      error={state === "error" ? t("error") : undefined}
    />
  )
}

const meta = {
  title: "Elements/AppCalendar",
  component: AppCalendar,
} satisfies Meta<typeof AppCalendar>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <CalendarStory state="default" />,
}
export const Selected: Story = {
  render: () => <CalendarStory state="selected" />,
}
export const DateRange: Story = {
  render: () => <CalendarStory state="range" />,
}
export const MultipleDates: Story = {
  render: () => <CalendarStory state="multiple" />,
}
export const WithError: Story = {
  render: () => <CalendarStory state="error" />,
}

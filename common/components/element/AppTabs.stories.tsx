import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppTabs from "./AppTabs"

type TabPanelProps = {
  content: string
}

function TabPanel({ content }: TabPanelProps) {
  return <div className="rounded-lg border p-4">{content}</div>
}

function DefaultStory() {
  const t = useTranslations("Storybook.appTabs")

  return (
    <AppTabs<TabPanelProps>
      tabs={[
        { displayName: t("electricity"), component: TabPanel },
        { displayName: t("gas"), component: TabPanel },
        { displayName: t("water"), component: TabPanel },
      ]}
      tabProps={[
        { content: t("electricityContent") },
        { content: t("gasContent") },
        { content: t("waterContent") },
      ]}
      className="w-full max-w-md"
    />
  )
}

const meta = {
  title: "Elements/AppTabs",
  component: AppTabs,
  args: {
    tabs: [],
  },
} satisfies Meta<typeof AppTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <DefaultStory /> }

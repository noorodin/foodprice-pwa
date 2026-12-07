import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppAccordion from "./AppAccordion"

function AccordionStory({
  type,
  disabled = false,
}: {
  type: "single" | "multiple"
  disabled?: boolean
}) {
  const t = useTranslations("Storybook.accordion")
  const items = [
    { id: "first", title: t("firstTitle"), content: t("firstContent") },
    {
      id: "second",
      title: t("secondTitle"),
      content: t("secondContent"),
      disabled,
    },
    { id: "third", title: t("thirdTitle"), content: t("thirdContent") },
  ]
  return type === "single" ? (
    <AppAccordion
      type="single"
      collapsible
      defaultValue="first"
      className="w-full max-w-xl"
      items={items}
    />
  ) : (
    <AppAccordion
      type="multiple"
      defaultValue={["first"]}
      className="w-full max-w-xl"
      items={items}
    />
  )
}

const meta = {
  title: "Elements/AppAccordion",
  component: AppAccordion,
  args: { type: "single", items: [] },
} satisfies Meta<typeof AppAccordion>
export default meta
type Story = StoryObj<typeof meta>
export const Single: Story = { render: () => <AccordionStory type="single" /> }
export const Multiple: Story = {
  render: () => <AccordionStory type="multiple" />,
}
export const Disabled: Story = {
  render: () => <AccordionStory type="single" disabled />,
}

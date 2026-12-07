import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import { Button } from "@/common/components/basic/button"
import { AppTooltip } from "./AppTooltip"

type TooltipSide = "top" | "right" | "bottom" | "left"

function TooltipStory({ side }: { side: TooltipSide }) {
  const t = useTranslations("Storybook.tooltip")

  return (
    <div className="flex min-h-32 items-center justify-center">
      <AppTooltip content={t(side)} side={side}>
        <Button variant="outline">{t("trigger")}</Button>
      </AppTooltip>
    </div>
  )
}

function DisabledTooltipStory() {
  const t = useTranslations("Storybook.tooltip")

  return (
    <div className="flex min-h-32 items-center justify-center">
      <AppTooltip content={t("disabled")}>
        <Button disabled>{t("trigger")}</Button>
      </AppTooltip>
    </div>
  )
}

const meta = {
  title: "Elements/AppTooltip",
  component: AppTooltip,
  args: { children: <span />, content: null },
} satisfies Meta<typeof AppTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Top: Story = { render: () => <TooltipStory side="top" /> }
export const Bottom: Story = { render: () => <TooltipStory side="bottom" /> }
export const Left: Story = { render: () => <TooltipStory side="left" /> }
export const Right: Story = { render: () => <TooltipStory side="right" /> }
export const DisabledTrigger: Story = { render: () => <DisabledTooltipStory /> }

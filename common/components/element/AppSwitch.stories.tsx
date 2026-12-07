import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppSwitch from "./AppSwitch"

function SwitchStatesStory() {
  const t = useTranslations("Storybook.switch")

  return (
    <div className="grid gap-4">
      <AppSwitch id="switch-on" label={t("on")} defaultChecked />
      <AppSwitch id="switch-off" label={t("off")} />
    </div>
  )
}

function DisabledSwitchStory() {
  const t = useTranslations("Storybook.switch")

  return <AppSwitch id="switch-disabled" label={t("disabled")} disabled />
}

function ControlledSwitchStory() {
  const t = useTranslations("Storybook.switch")
  const [checked, setChecked] = useState(false)

  return (
    <AppSwitch
      id="switch-controlled"
      label={t("controlled")}
      checked={checked}
      onCheckedChange={setChecked}
    />
  )
}

const meta = {
  title: "Elements/AppSwitch",
  component: AppSwitch,
} satisfies Meta<typeof AppSwitch>

export default meta
type Story = StoryObj<typeof meta>

export const States: Story = { render: () => <SwitchStatesStory /> }
export const Disabled: Story = { render: () => <DisabledSwitchStory /> }
export const Controlled: Story = { render: () => <ControlledSwitchStory /> }

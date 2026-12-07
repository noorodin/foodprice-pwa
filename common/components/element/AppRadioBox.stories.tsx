import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppRadioBox from "./AppRadioBox"

type RadioState = "default" | "error" | "disabled"

function RadioBoxStory({ state }: { state: RadioState }) {
  const t = useTranslations("Storybook.radio")

  return (
    <AppRadioBox
      name="plan"
      label={t("label")}
      options={[
        { label: t("basic"), value: "basic" },
        { label: t("pro"), value: "pro" },
      ]}
      defaultValue={state === "disabled" ? "pro" : "basic"}
      error={state === "error" ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

const meta = {
  title: "Elements/AppRadioBox",
  component: AppRadioBox,
  args: { name: "", options: [] },
} satisfies Meta<typeof AppRadioBox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <RadioBoxStory state="default" />,
}
export const WithError: Story = {
  render: () => <RadioBoxStory state="error" />,
}
export const Disabled: Story = {
  render: () => <RadioBoxStory state="disabled" />,
}

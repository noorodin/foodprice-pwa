import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppCheckbox from "./AppCheckbox"

type CheckboxState = "default" | "error" | "disabled"

function CheckboxStory({ state }: { state: CheckboxState }) {
  const t = useTranslations("Storybook.checkbox")

  return (
    <AppCheckbox
      name="terms"
      label={t("label")}
      required
      defaultChecked={state === "disabled"}
      error={state === "error" ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

const meta = {
  title: "Elements/AppCheckbox",
  component: AppCheckbox,
  args: { label: "", name: "" },
} satisfies Meta<typeof AppCheckbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <CheckboxStory state="default" />,
}
export const WithError: Story = {
  render: () => <CheckboxStory state="error" />,
}
export const Disabled: Story = {
  render: () => <CheckboxStory state="disabled" />,
}

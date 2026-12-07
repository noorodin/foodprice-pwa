import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppSelect from "./AppSelect"

type SelectState = "default" | "error" | "disabled"

function SelectStory({ state }: { state: SelectState }) {
  const t = useTranslations("Storybook.select")

  return (
    <AppSelect
      name="country"
      label={t("label")}
      placeholder={t("placeholder")}
      options={[
        { label: t("iran"), value: "ir" },
        { label: t("turkey"), value: "tr" },
      ]}
      defaultValue={state === "disabled" ? "tr" : "ir"}
      error={state === "error" ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

const meta = {
  title: "Elements/AppSelect",
  component: AppSelect,
} satisfies Meta<typeof AppSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <SelectStory state="default" /> }
export const WithError: Story = { render: () => <SelectStory state="error" /> }
export const Disabled: Story = {
  render: () => <SelectStory state="disabled" />,
}

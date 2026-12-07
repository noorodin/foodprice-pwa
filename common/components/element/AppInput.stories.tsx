import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppInput from "./AppInput"

type InputState = "default" | "error" | "disabled"

function InputStory({ state }: { state: InputState }) {
  const t = useTranslations("Storybook.input")

  return (
    <AppInput
      name="fullName"
      label={t("label")}
      placeholder={t("placeholder")}
      defaultValue={state === "disabled" ? t("disabledValue") : undefined}
      error={state === "error" ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

const meta = {
  title: "Elements/AppInput",
  component: AppInput,
} satisfies Meta<typeof AppInput>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <InputStory state="default" /> }
export const WithError: Story = { render: () => <InputStory state="error" /> }
export const Disabled: Story = { render: () => <InputStory state="disabled" /> }

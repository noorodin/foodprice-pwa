import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppTextarea from "./AppTextarea"

type TextareaStoryState = "default" | "placeholder" | "disabled" | "validation"

function TextareaStory({ state }: { state: TextareaStoryState }) {
  const t = useTranslations("Storybook.textarea")

  return (
    <AppTextarea
      name="message"
      label={state === "disabled" ? t("disabledLabel") : t("label")}
      placeholder={state === "placeholder" ? t("placeholder") : undefined}
      defaultValue={state === "disabled" ? t("disabledValue") : undefined}
      disabled={state === "disabled"}
      error={state === "validation" ? t("error") : undefined}
    />
  )
}

const meta = {
  title: "Elements/AppTextarea",
  component: AppTextarea,
} satisfies Meta<typeof AppTextarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <TextareaStory state="default" />,
}
export const WithPlaceholder: Story = {
  render: () => <TextareaStory state="placeholder" />,
}
export const Disabled: Story = {
  render: () => <TextareaStory state="disabled" />,
}
export const WithValidationState: Story = {
  render: () => <TextareaStory state="validation" />,
}

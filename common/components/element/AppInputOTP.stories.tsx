import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppInputOTP from "./AppInputOTP"

type InputOtpState = "default" | "error" | "disabled"

function InputOtpStory({ state }: { state: InputOtpState }) {
  const t = useTranslations("Storybook.otp")
  const value =
    state === "disabled" ? "123456" : state === "error" ? "123" : undefined

  return (
    <AppInputOTP
      name="otp"
      label={t("label")}
      maxLength={6}
      value={value}
      error={state === "error" ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

const meta = {
  title: "Elements/AppInputOTP",
  component: AppInputOTP,
} satisfies Meta<typeof AppInputOTP>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <InputOtpStory state="default" />,
}
export const WithError: Story = {
  render: () => <InputOtpStory state="error" />,
}
export const Disabled: Story = {
  render: () => <InputOtpStory state="disabled" />,
}

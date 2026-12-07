import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppFormError from "./AppFormError"

function LocalizedFormError() {
  const t = useTranslations("Storybook.formError")

  return <AppFormError error={t("default")} />
}

const meta = {
  title: "Elements/AppFormError",
  component: AppFormError,
} satisfies Meta<typeof AppFormError>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <LocalizedFormError /> }

import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"
import { useState } from "react"

import AppButton from "@/common/components/element/AppButton"

import { AppAlertDialog } from "./AppAlertDialog"

function wait(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

function StandardAlertDialogStory() {
  const t = useTranslations("Storybook.alertDialog")

  return (
    <AppAlertDialog
      title={t("standardTitle")}
      description={t("standardDescription")}
      confirmText={t("submitConfirm")}
      onConfirm={() => wait(1_000)}
      trigger={<AppButton>{t("submitTrigger")}</AppButton>}
    />
  )
}

function DestructiveAlertDialogStory() {
  const t = useTranslations("Storybook.alertDialog")

  return (
    <AppAlertDialog
      title={t("destructiveTitle")}
      description={t("destructiveDescription")}
      variant="destructive"
      confirmText={t("deleteConfirm")}
      onConfirm={() => wait(1_000)}
      trigger={
        <AppButton variant="destructive">{t("deleteTrigger")}</AppButton>
      }
    />
  )
}

function WarningAlertDialogStory() {
  const t = useTranslations("Storybook.alertDialog")

  return (
    <AppAlertDialog
      title={t("warningTitle")}
      description={t("warningDescription")}
      variant="warning"
      confirmText={t("warningConfirm")}
      onConfirm={() => wait(1_000)}
      trigger={<AppButton>{t("warningTrigger")}</AppButton>}
    />
  )
}

function ControlledAlertDialogStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.alertDialog")

  return (
    <>
      <AppButton onClick={() => setOpen(true)}>
        {t("controlledTrigger")}
      </AppButton>
      <AppAlertDialog
        open={open}
        onOpenChange={setOpen}
        title={t("controlledTitle")}
        description={t("controlledDescription")}
        confirmText={t("controlledConfirm")}
        onConfirm={() => wait(1_000)}
      />
    </>
  )
}

const meta = {
  title: "Elements/AppAlertDialog",
  component: AppAlertDialog,
  args: {
    title: "",
    onConfirm: () => undefined,
  },
} satisfies Meta<typeof AppAlertDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Standard: Story = {
  render: () => <StandardAlertDialogStory />,
}

export const Destructive: Story = {
  render: () => <DestructiveAlertDialogStory />,
}

export const Warning: Story = {
  render: () => <WarningAlertDialogStory />,
}

export const Controlled: Story = {
  render: () => <ControlledAlertDialogStory />,
}

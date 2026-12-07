import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"
import { useState } from "react"

import { Input } from "@/common/components/basic/input"
import AppButton from "./AppButton"
import AppDialog, {
  AppDialogActionFooter,
  type AppDialogSize,
} from "./AppDialog"

function DialogForm() {
  const t = useTranslations("Storybook.dialog")

  return (
    <div className="grid gap-2">
      <label className="text-sm font-medium" htmlFor="dialog-name">
        {t("nameLabel")}
      </label>
      <Input id="dialog-name" placeholder={t("namePlaceholder")} />
    </div>
  )
}

function BasicDialogStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.dialog")

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<AppButton>{t("open")}</AppButton>}
      title={t("title")}
      description={t("description")}
    >
      <DialogForm />
    </AppDialog>
  )
}

function WithFooterDialogStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.dialog")

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<AppButton>{t("open")}</AppButton>}
      title={t("title")}
      description={t("description")}
      footer={
        <AppDialogActionFooter
          onCancel={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
        />
      }
    >
      <DialogForm />
    </AppDialog>
  )
}

function LoadingActionsDialogStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.dialog")

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<AppButton>{t("open")}</AppButton>}
      title={t("title")}
      description={t("description")}
      footer={
        <AppDialogActionFooter onCancel={() => setOpen(false)} isLoading />
      }
    >
      <DialogForm />
    </AppDialog>
  )
}

function CustomSizeDialogStory({ size }: { size: AppDialogSize }) {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.dialog")

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      size={size}
      trigger={<AppButton variant="outline">{t(`sizes.${size}`)}</AppButton>}
      title={t("title")}
    >
      <p>{t("sizeDescription", { size: t(`sizes.${size}`) })}</p>
    </AppDialog>
  )
}

function CustomSizeDialogStories() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["sm", "md", "lg"] as const).map((size) => (
        <CustomSizeDialogStory key={size} size={size} />
      ))}
    </div>
  )
}

function LongContentDialogStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.dialog")

  return (
    <AppDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<AppButton>{t("openLongContent")}</AppButton>}
      title={t("longContentTitle")}
      description={t("longContentDescription")}
      size="lg"
      footer={
        <AppDialogActionFooter
          onCancel={() => setOpen(false)}
          onConfirm={() => setOpen(false)}
          confirmText={t("save")}
        />
      }
    >
      <div className="space-y-4">
        {Array.from({ length: 24 }, (_, index) => (
          <p key={index}>{t("longContentItem", { index: index + 1 })}</p>
        ))}
      </div>
    </AppDialog>
  )
}

const meta = {
  title: "Elements/AppDialog",
  component: AppDialog,
  args: {
    open: false,
    onOpenChange: () => undefined,
    children: null,
  },
} satisfies Meta<typeof AppDialog>

export default meta
type Story = StoryObj<typeof meta>

export const Basic: Story = { render: () => <BasicDialogStory /> }
export const WithFooter: Story = { render: () => <WithFooterDialogStory /> }
export const LoadingActions: Story = {
  render: () => <LoadingActionsDialogStory />,
}
export const CustomSize: Story = {
  render: () => <CustomSizeDialogStories />,
}
export const LongContent: Story = {
  render: () => <LongContentDialogStory />,
}

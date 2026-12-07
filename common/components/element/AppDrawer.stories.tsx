import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { useTranslations } from "next-intl"

import AppButton from "./AppButton"
import AppDrawer, { type AppDrawerSide } from "./AppDrawer"

function DrawerContent() {
  const t = useTranslations("Storybook.drawer")
  return <p>{t("content")}</p>
}

function DrawerStory({
  side = "bottom",
  description = false,
  footer = false,
}: {
  side?: AppDrawerSide
  description?: boolean
  footer?: boolean
}) {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.drawer")

  return (
    <AppDrawer
      open={open}
      onOpenChange={setOpen}
      side={side}
      trigger={<AppButton>{t("open")}</AppButton>}
      title={t("title")}
      description={description ? t("description") : undefined}
      footer={
        footer ? (
          <AppButton onClick={() => setOpen(false)}>{t("footer")}</AppButton>
        ) : undefined
      }
    >
      <DrawerContent />
    </AppDrawer>
  )
}

function ControlledDrawerStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.drawer")

  return (
    <div className="flex flex-wrap gap-3">
      <AppButton onClick={() => setOpen(true)}>{t("openControlled")}</AppButton>
      <AppDrawer
        open={open}
        onOpenChange={setOpen}
        side="start"
        title={t("title")}
      >
        <DrawerContent />
      </AppDrawer>
    </div>
  )
}

function LongContentDrawerStory() {
  const [open, setOpen] = useState(false)
  const t = useTranslations("Storybook.drawer")

  return (
    <AppDrawer
      open={open}
      onOpenChange={setOpen}
      side="end"
      trigger={<AppButton>{t("open")}</AppButton>}
      title={t("longContentTitle")}
      description={t("longContentDescription")}
    >
      <div className="space-y-4">
        {Array.from({ length: 24 }, (_, index) => (
          <p key={index}>{t("longContentItem", { index: index + 1 })}</p>
        ))}
      </div>
    </AppDrawer>
  )
}

const meta = {
  title: "Elements/AppDrawer",
  component: AppDrawer,
  args: { title: "", children: null },
  argTypes: {
    side: {
      control: "select",
      options: ["top", "bottom", "left", "right", "start", "end"],
    },
    open: { control: "boolean" },
  },
} satisfies Meta<typeof AppDrawer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <DrawerStory /> }
export const WithDescription: Story = {
  render: () => <DrawerStory description />,
}
export const WithFooter: Story = {
  render: () => <DrawerStory footer />,
}
export const Controlled: Story = { render: () => <ControlledDrawerStory /> }
export const LongContent: Story = {
  render: () => <LongContentDrawerStory />,
}

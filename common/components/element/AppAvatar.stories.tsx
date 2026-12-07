import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppAvatar from "./AppAvatar"

function AvatarExamplesStory() {
  const t = useTranslations("Storybook.table")
  const name = t("records.0.name")

  return (
    <div className="flex items-center gap-4">
      <AppAvatar size="sm" src="https://github.com/shadcn.png" alt={name} />
      <AppAvatar alt={name} />
      <AppAvatar size="lg" alt={name} src="https://github.com/shadcn.png" />
      <AppAvatar
        alt={name}
        src="https://github.com/shadcn.png"
        className="h-20! w-20!"
      />
    </div>
  )
}

const meta = {
  title: "Elements/AppAvatar",
  component: AppAvatar,
  args: { alt: "" },
} satisfies Meta<typeof AppAvatar>

export default meta
type Story = StoryObj<typeof meta>

export const Examples: Story = { render: () => <AvatarExamplesStory /> }

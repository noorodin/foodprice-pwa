import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppAttachment from "./AppAttachment"

function AttachmentStory({
  state,
}: {
  state: "empty" | "success" | "error" | "readonly"
}) {
  const t = useTranslations("Storybook.attachment")
  const file = {
    id: "document",
    name: t("fileName"),
    size: 1_572_864,
    status: state === "error" ? ("error" as const) : ("success" as const),
    url: "#",
  }
  return (
    <AppAttachment
      className="w-full max-w-xl"
      maxSize={2 * 1024 * 1024}
      readOnly={state === "readonly"}
      error={state === "error" ? t("error") : undefined}
      {...(state === "empty"
        ? {
            defaultFiles: [
              {
                ...file,
                status: "uploading" as const,
                progress: 65,
                url: undefined,
              },
            ],
          }
        : {
            files: [file],
          })}
    />
  )
}

const meta = {
  title: "Elements/AppAttachment",
  component: AppAttachment,
  args: {},
} satisfies Meta<typeof AppAttachment>
export default meta
type Story = StoryObj<typeof meta>
export const EmptyAndUploading: Story = {
  render: () => <AttachmentStory state="empty" />,
}
export const Uncontrolled: Story = {
  render: () => (
    <AppAttachment className="h-100 w-full" maxSize={50 * 1024 * 1024} />
  ),
}
export const Uploaded: Story = {
  render: () => <AttachmentStory state="success" />,
}
export const ErrorState: Story = {
  render: () => <AttachmentStory state="error" />,
}
export const ReadOnly: Story = {
  render: () => <AttachmentStory state="readonly" />,
}

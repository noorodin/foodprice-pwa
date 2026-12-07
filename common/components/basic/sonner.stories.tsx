import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

import AppButton from "@/common/components/element/AppButton"
import { Toaster } from "./sonner"

function ToastExamplesStory() {
  const t = useTranslations("Storybook.sonner")

  return (
    <>
      <Toaster position="top-center" richColors closeButton />
      <div className="flex flex-wrap gap-3">
        <AppButton onClick={() => toast.success(t("success"))}>
          {t("success")}
        </AppButton>
        <AppButton
          variant="destructive"
          onClick={() => toast.error(t("error"))}
        >
          {t("error")}
        </AppButton>
        <AppButton onClick={() => toast.info(t("info"))}>{t("info")}</AppButton>
        <AppButton onClick={() => toast.warning(t("warning"))}>
          {t("warning")}
        </AppButton>
      </div>
    </>
  )
}

const meta = {
  title: "Basic/Sonner",
  component: Toaster,
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

export const ToastExamples: Story = {
  render: () => <ToastExamplesStory />,
}

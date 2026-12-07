import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useTranslations } from "next-intl"

import AppScrollArea from "./AppScrollArea"

function ScrollAreaItems({ count = 30 }: { count?: number }) {
  const t = useTranslations("Common.scrollArea")

  return (
    <div className="grid gap-2 p-3">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="rounded-md bg-muted px-3 py-2">
          {t("item", { index: index + 1 })}
        </div>
      ))}
    </div>
  )
}

function VerticalWithMaxHeightStory() {
  const t = useTranslations("Common.scrollArea")

  return (
    <div className="grid w-full max-w-md gap-3">
      <h3 className="font-medium">{t("verticalWithMaxHeight")}</h3>
      <AppScrollArea maxHeight={240} scrollbarType="always">
        <ScrollAreaItems />
      </AppScrollArea>
    </div>
  )
}

function HorizontalStory() {
  const t = useTranslations("Common.scrollArea")

  return (
    <div className="grid w-full max-w-md gap-3">
      <h3 className="font-medium">{t("horizontal")}</h3>
      <AppScrollArea
        height={96}
        orientation="horizontal"
        scrollbarType="always"
      >
        <div className="flex w-max gap-2 p-3">
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className="w-36 rounded-md bg-muted px-3 py-2">
              {t("item", { index: index + 1 })}
            </div>
          ))}
        </div>
      </AppScrollArea>
    </div>
  )
}

function BothStory() {
  const t = useTranslations("Common.scrollArea")

  return (
    <div className="grid w-full max-w-md gap-3">
      <h3 className="font-medium">{t("both")}</h3>
      <AppScrollArea height={240} orientation="both" scrollbarType="always">
        <div className="grid w-3xl grid-cols-4 gap-2 p-3">
          {Array.from({ length: 32 }, (_, index) => (
            <div key={index} className="rounded-md bg-muted px-3 py-2">
              {t("item", { index: index + 1 })}
            </div>
          ))}
        </div>
      </AppScrollArea>
    </div>
  )
}

const meta = {
  title: "Elements/AppScrollArea",
  component: AppScrollArea,
} satisfies Meta<typeof AppScrollArea>

export default meta
type Story = StoryObj<typeof meta>

export const VerticalWithMaxHeight: Story = {
  render: () => <VerticalWithMaxHeightStory />,
}

export const Horizontal: Story = {
  render: () => <HorizontalStory />,
}

export const Both: Story = {
  render: () => <BothStory />,
}

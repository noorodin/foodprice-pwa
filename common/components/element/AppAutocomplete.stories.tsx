import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { useTranslations } from "next-intl"

import AppAutocomplete from "./AppAutocomplete"

type AutocompleteState = "default" | "error" | "disabled"

function useCityOptions() {
  const t = useTranslations("Storybook.autocomplete")
  return [
    { label: t("tehran"), value: "tehran" },
    { label: t("shiraz"), value: "shiraz" },
    { label: t("isfahan"), value: "isfahan" },
    { label: t("tabriz"), value: "tabriz" },
  ]
}

function AutocompleteStory({ state }: { state: AutocompleteState }) {
  const t = useTranslations("Storybook.autocomplete")
  const options = useCityOptions()
  const [value, setValue] = useState(state === "disabled" ? "shiraz" : "")
  const [hasError, setHasError] = useState(state === "error")

  return (
    <AppAutocomplete
      name="city"
      label={t("label")}
      options={options}
      value={value}
      onChange={(nextValue) => {
        if (Array.isArray(nextValue)) return
        setValue(nextValue)
        if (nextValue) setHasError(false)
      }}
      error={hasError ? t("error") : undefined}
      disabled={state === "disabled"}
    />
  )
}

function MultipleStory() {
  const t = useTranslations("Storybook.autocomplete")
  const options = useCityOptions()
  const [value, setValue] = useState<string[]>(["tehran", "shiraz"])
  return (
    <AppAutocomplete
      name="cities"
      label={t("multipleLabel")}
      options={options}
      multiple
      value={value}
      onChange={(nextValue) =>
        setValue(Array.isArray(nextValue) ? nextValue : [])
      }
    />
  )
}

const meta = {
  title: "Elements/AppAutocomplete",
  component: AppAutocomplete,
  args: { options: [] },
} satisfies Meta<typeof AppAutocomplete>
export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = {
  render: () => <AutocompleteStory state="default" />,
}
export const Multiple: Story = { render: () => <MultipleStory /> }
export const WithError: Story = {
  render: () => <AutocompleteStory state="error" />,
}
export const Disabled: Story = {
  render: () => <AutocompleteStory state="disabled" />,
}

"use client"

import type { ComponentProps, ReactNode } from "react"
import { useLocale } from "next-intl"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/common/components/basic/accordion"
import { getDirection } from "@/common/i18n/utils"

type AppAccordionItem = {
  id: string
  title: ReactNode
  content: ReactNode
  disabled?: boolean
}
type AppAccordionBaseProps = {
  items: AppAccordionItem[]
  className?: ComponentProps<"div">["className"]
}
type AppAccordionProps =
  | (AppAccordionBaseProps & {
      type: "single"
      collapsible?: boolean
      value?: string
      defaultValue?: string
      onValueChange?: (value: string) => void
    })
  | (AppAccordionBaseProps & {
      type: "multiple"
      value?: string[]
      defaultValue?: string[]
      onValueChange?: (value: string[]) => void
    })

function AppAccordion({ items, ...props }: AppAccordionProps) {
  const locale = useLocale()
  const content = items.map((item) => (
    <AccordionItem key={item.id} value={item.id} disabled={item.disabled}>
      <AccordionTrigger>{item.title}</AccordionTrigger>
      <AccordionContent>{item.content}</AccordionContent>
    </AccordionItem>
  ))

  if (props.type === "single") {
    return (
      <Accordion dir={getDirection(locale)} {...props}>
        {content}
      </Accordion>
    )
  }

  return (
    <Accordion dir={getDirection(locale)} {...props}>
      {content}
    </Accordion>
  )
}

export type { AppAccordionItem, AppAccordionProps }
export { AppAccordion }
export default AppAccordion

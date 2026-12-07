"use client"

import {
  type ComponentProps,
  type ComponentType,
  type ReactNode,
  useCallback,
  useState,
} from "react"
import { useLocale } from "next-intl"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/common/components/basic/tabs"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "@/common/lib/utils"
import AppScrollArea from "./AppScrollArea"

type AppTabConfig<T extends Record<string, unknown>> = {
  displayName?: ReactNode
  component: ComponentType<T>
}

type AppTabsProps<T extends Record<string, unknown>> = {
  tabs: AppTabConfig<T>[]
  activeTab?: number
  defaultActiveTab?: number
  onActiveTabChange?: (activeTab: number) => void
  className?: ComponentProps<"div">["className"]
  tabContentClassName?: ComponentProps<"div">["className"]
  tabsClassName?: ComponentProps<"div">["className"]
  preventFocusOnTabs?: boolean
  tabProps?: T[]
}

function AppTabs<T extends Record<string, unknown>>({
  tabs,
  activeTab,
  defaultActiveTab = 0,
  onActiveTabChange,
  className,
  tabContentClassName,
  tabsClassName,
  preventFocusOnTabs = false,
  tabProps,
}: AppTabsProps<T>) {
  const locale = useLocale()
  const [uncontrolledValue, setUncontrolledValue] = useState(
    defaultActiveTab.toString()
  )
  const value = activeTab?.toString() ?? uncontrolledValue
  const activeTabIndex = Number(value)
  const activeTabConfig = tabs[activeTabIndex]
  const ActiveTabComponent = activeTabConfig?.component

  const handleValueChange = useCallback(
    (nextValue: string) => {
      if (activeTab === undefined) {
        setUncontrolledValue(nextValue)
      }

      onActiveTabChange?.(Number(nextValue))
    },
    [activeTab, onActiveTabChange]
  )

  if (!ActiveTabComponent) {
    return null
  }

  const currentTabProps = (tabProps?.[activeTabIndex] ?? {}) as T

  return (
    <Tabs
      value={value}
      dir={getDirection(locale)}
      onValueChange={handleValueChange}
      className={cn("h-full bg-app-surface", className)}
    >
      <AppScrollArea
        orientation="horizontal"
        dir={getDirection(locale)}
        className="w-full border-b border-app-border"
      >
        <TabsList
          className={cn(
            "flex h-auto w-max min-w-full justify-start gap-4 rounded-none bg-app-surface px-4 pb-0! sm:gap-8 sm:px-6",
            tabsClassName
          )}
        >
          {tabs.map((tab, index) => (
            <TabsTrigger
              key={index}
              value={index.toString()}
              tabIndex={preventFocusOnTabs ? -1 : undefined}
              className="flex-none cursor-pointer rounded-none border-x-0 border-t-0 px-0 pt-4 pb-3 text-warning shadow-none after:transition-all after:duration-300 after:ease-in-out data-[state=active]:border-b-4 data-[state=active]:border-app-orange data-[state=active]:bg-transparent data-[state=active]:font-medium data-[state=active]:text-warning data-[state=active]:shadow-none"
            >
              {tab.displayName}
            </TabsTrigger>
          ))}
        </TabsList>
      </AppScrollArea>

      <TabsContent
        value={value}
        tabIndex={preventFocusOnTabs ? -1 : undefined}
        className={cn("bg-app-surface", tabContentClassName)}
      >
        <ActiveTabComponent {...currentTabProps} />
      </TabsContent>
    </Tabs>
  )
}

export type { AppTabConfig, AppTabsProps }
export { AppTabs }
export default AppTabs

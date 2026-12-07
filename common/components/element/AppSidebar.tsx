"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocale } from "next-intl"
import type { ReactNode } from "react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/common/components/basic/sidebar"
import { getDirection } from "@/common/i18n/utils"
import { useIsMobile } from "@/common/hooks/use-is-mobile"
import { cn } from "@/common/lib/utils"
import type { AppSidebarNavigationItem } from "./AppSidebar.constants"
import AppScrollArea from "./AppScrollArea"
type AppSidebarProps = {
  brand: ReactNode
  items: AppSidebarNavigationItem[]
  footer?: ReactNode
}

export function AppSidebar({ brand, items, footer }: AppSidebarProps) {
  const pathname = usePathname()
  const locale = useLocale()
  const direction = getDirection(locale)
  const { open, openMobile, setOpen } = useSidebar()
  const isMobile = useIsMobile()
  const isOpen = isMobile ? openMobile : open

  return (
    <Sidebar
      side={direction === "rtl" ? "right" : "left"}
      aria-label="Navigation"
      className="border-l border-app-border bg-app-surface"
    >
      <AppScrollArea dir={direction} className="h-full">
        <div className="flex h-lvh flex-col justify-between">
          <section className="px-3 pb-6">
            <SidebarHeader
              className={cn(
                "border-none p-0 px-3 pt-6",
                isOpen ? "items-stretch" : "items-center"
              )}
            >
              <div className={cn("mb-8", !isOpen && "sr-only")}>{brand}</div>
            </SidebarHeader>
            <SidebarContent className="p-0">
              <SidebarMenu className="gap-1">
                {items.map(
                  ({ href, label, icon: Icon }) => (
                    <SidebarMenuItem key={href}>
                      <SidebarMenuButton
                        asChild
                        data-active={pathname === href}
                        className={cn(
                          "h-12 justify-start gap-4 rounded-sm px-4 text-sm font-medium text-app-foreground hover:bg-app-hover data-[active=true]:bg-app-active data-[active=true]:text-app-active-foreground",
                          !isOpen && "justify-center px-2"
                        )}
                      >
                        <Link
                          href={href}
                          onClick={() => isMobile && setOpen(false)}
                        >
                          <Icon
                            className="size-6 shrink-0 stroke-[1.7]"
                            aria-hidden="true"
                          />
                          {isOpen && (
                            <span className="truncate">{label}</span>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                )}
              </SidebarMenu>
            </SidebarContent>
          </section>

          {footer && (
            <section className="mt-3 border-t border-app-border p-6 text-xs text-app-foreground">
              {footer}
            </section>
          )}
        </div>
      </AppScrollArea>
    </Sidebar>
  )
}

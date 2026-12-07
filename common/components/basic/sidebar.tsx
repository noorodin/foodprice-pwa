"use client"

import type { ComponentProps, ReactNode } from "react"
import { createContext, useCallback, useContext, useState } from "react"
import { Slot } from "radix-ui"

import { cn } from "@/common/lib/utils"
import { useIsMobile } from "@/common/hooks/use-is-mobile"
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/common/components/basic/sheet"

type SidebarContextValue = {
  open: boolean
  openMobile: boolean
  setOpen: (open: boolean) => void
  setOpenMobile: (open: boolean) => void
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)
const SIDEBAR_COOKIE_NAME = "sidebar:state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7

function SidebarProvider({
  defaultOpen = true,
  children,
}: {
  defaultOpen?: boolean
  children: ReactNode
}) {
  const [open, setOpenState] = useState(defaultOpen)
  const [openMobile, setOpenMobile] = useState(false)
  const isMobile = useIsMobile()

  const setDesktopOpen = useCallback((nextOpen: boolean) => {
    setOpenState(nextOpen)
    document.cookie = `${SIDEBAR_COOKIE_NAME}=${nextOpen}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`
  }, [])

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (isMobile) {
        setOpenMobile(nextOpen)
        return
      }

      setDesktopOpen(nextOpen)
    },
    [isMobile, setDesktopOpen]
  )

  const toggleSidebar = useCallback(() => {
    if (isMobile) {
      setOpenMobile((currentOpen) => !currentOpen)
      return
    }

    setDesktopOpen(!open)
  }, [isMobile, open, setDesktopOpen])

  return (
    <SidebarContext.Provider
      value={{ open, openMobile, setOpen, setOpenMobile, toggleSidebar }}
    >
      {children}
    </SidebarContext.Provider>
  )
}

function useSidebar() {
  const context = useContext(SidebarContext)

  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider")
  }

  return context
}

function Sidebar({
  side = "left",
  desktopWidth = "default",
  className,
  ...props
}: ComponentProps<"aside"> & {
  side?: "left" | "right"
  desktopWidth?: "default" | "wide"
}) {
  const { open, openMobile, setOpenMobile } = useSidebar()
  const isMobile = useIsMobile()
  const isOpen = isMobile ? openMobile : open
  const sidebar = (
    <aside
      data-slot="sidebar"
      data-state={isOpen ? "expanded" : "collapsed"}
      data-side={side}
      className={cn(
        "flex h-dvh flex-1 shrink-0 flex-col border-border bg-sidebar text-sidebar-foreground",
        className
      )}
      {...props}
    />
  )

  return (
    <>
      <div
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 transition-[width] duration-200 md:flex",
          open ? (desktopWidth === "wide" ? "w-78" : "w-62") : "w-12"
        )}
      >
        {sidebar}
      </div>
      <Sheet open={isMobile && openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side={side} className="p-0 md:hidden">
          <SheetTitle className="sr-only">
            {props["aria-label"] ?? "Sidebar"}
          </SheetTitle>
          {sidebar}
        </SheetContent>
      </Sheet>
    </>
  )
}

function SidebarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("border-b border-sidebar-border p-3", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("flex min-h-0 flex-1 flex-col gap-2 p-2", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: ComponentProps<"ul">) {
  return <ul className={cn("flex flex-col gap-1", className)} {...props} />
}

function SidebarMenuItem({ className, ...props }: ComponentProps<"li">) {
  return <li className={className} {...props} />
}

function SidebarMenuButton({
  className,
  asChild = false,
  ...props
}: ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      className={cn(
        "flex h-9 items-center gap-3 rounded-md px-2 text-sm transition-colors outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
}

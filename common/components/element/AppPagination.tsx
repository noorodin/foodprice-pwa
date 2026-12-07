"use client"

import type { Table } from "@tanstack/react-table"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/common/components/basic/pagination"
import { getDirection } from "@/common/i18n/utils"
import { cn } from "cn"

type AppPaginationProps = {
  /** Zero-based, matching TanStack Table's pagination state. */
  pageIndex: number
  pageCount: number
  onPageChange: (pageIndex: number) => void
  canPreviousPage?: boolean
  canNextPage?: boolean
  siblingCount?: number
  showEdges?: boolean
  className?: string
}

type PaginationEntry = number | "ellipsis"

export function getPaginationRange(
  pageIndex: number,
  pageCount: number,
  siblingCount: number,
  showEdges: boolean
): PaginationEntry[] {
  if (pageCount <= 0) return []
  const currentPage = Math.min(Math.max(pageIndex, 0), pageCount - 1)
  const visiblePages = new Set<number>()
  const start = Math.max(0, currentPage - siblingCount)
  const end = Math.min(pageCount - 1, currentPage + siblingCount)

  for (let page = start; page <= end; page += 1) visiblePages.add(page)
  if (showEdges) {
    visiblePages.add(0)
    visiblePages.add(pageCount - 1)
  }

  const pages = [...visiblePages].sort((a, b) => a - b)
  return pages.flatMap((page, index) => {
    const previousPage = pages[index - 1]
    return previousPage !== undefined && page - previousPage > 1
      ? (["ellipsis", page] as const)
      : [page]
  })
}

/** Maps a TanStack Table instance to the props accepted by AppPagination. */
export function getAppPaginationTableProps<TData>(table: Table<TData>) {
  return {
    pageIndex: table.getState().pagination.pageIndex,
    pageCount: table.getPageCount(),
    onPageChange: table.setPageIndex,
    canPreviousPage: table.getCanPreviousPage(),
    canNextPage: table.getCanNextPage(),
  }
}

export function AppPagination({
  pageIndex,
  pageCount,
  onPageChange,
  canPreviousPage = pageIndex > 0,
  canNextPage = pageIndex < pageCount - 1,
  siblingCount = 1,
  showEdges = true,
  className,
}: AppPaginationProps) {
  const locale = useLocale()
  const t = useTranslations("Common.pagination")
  const direction = getDirection(locale)
  const pages = getPaginationRange(
    pageIndex,
    pageCount,
    Math.max(0, siblingCount),
    showEdges
  )

  if (pageCount <= 1) return null

  return (
    <Pagination
      dir={direction}
      aria-label={t("navigation")}
      className={className}
    >
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious asChild>
            <button
              type="button"
              aria-label={t("previous")}
              disabled={!canPreviousPage}
              onClick={() => onPageChange(pageIndex - 1)}
            >
              <ChevronLeft className="rtl:rotate-180" />
              <span className="hidden text-xs sm:inline">{t("previous")}</span>
            </button>
          </PaginationPrevious>
        </PaginationItem>
        {pages.map((page, index) =>
          page === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink asChild isActive={page === pageIndex}>
                <button
                  type="button"
                  aria-label={t("goToPage", { page: page + 1 })}
                  onClick={() => onPageChange(page)}
                  className={cn(
                    page === pageIndex &&
                      "border-0! bg-app-active! text-app-active-foreground"
                  )}
                >
                  {page + 1}
                </button>
              </PaginationLink>
            </PaginationItem>
          )
        )}
        <PaginationItem>
          <PaginationNext asChild>
            <button
              type="button"
              aria-label={t("next")}
              disabled={!canNextPage}
              onClick={() => onPageChange(pageIndex + 1)}
            >
              <span className="hidden text-xs sm:inline">{t("next")}</span>
              <ChevronRight className="rtl:rotate-180" />
            </button>
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

export type { AppPaginationProps }

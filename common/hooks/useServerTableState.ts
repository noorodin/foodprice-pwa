"use client"

import { useState } from "react"
import type { SortingState } from "@tanstack/react-table"

import { areDeeplyEqual } from "@/common/utils/object"

type UseServerTableStateOptions<TFilters> = {
  initialFilters: TFilters
  defaultSort: string
  defaultPageSize?: number
}

export function useServerTableState<TFilters extends object>({
  initialFilters,
  defaultSort,
  defaultPageSize = 10,
}: UseServerTableStateOptions<TFilters>) {
  const [filters, setFilters] = useState(initialFilters)
  const [draftFilters, setDraftFilters] = useState(initialFilters)
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(defaultPageSize)
  const [sorting, setSorting] = useState<SortingState>([])

  const updateDraftFilters = (next: Partial<TFilters>) => {
    setDraftFilters((previous) => ({ ...previous, ...next }))
  }

  const applyFilters = () => {
    setFilters(draftFilters)
    setPageIndex(0)
  }

  const removeFilters = (next: Partial<TFilters>) => {
    const updatedFilters = { ...filters, ...next }

    setDraftFilters(updatedFilters)
    setFilters(updatedFilters)
    setPageIndex(0)
  }

  const resetFilters = () => {
    setDraftFilters(initialFilters)
    setFilters(initialFilters)
    setPageIndex(0)
  }

  const handleSortingChange = (nextSorting: SortingState) => {
    setSorting(nextSorting)
    setPageIndex(0)
  }

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize)
    setPageIndex(0)
  }

  return {
    filters,
    draftFilters,
    hasActiveFilters: !areDeeplyEqual(filters, initialFilters),
    pageIndex,
    pageSize,
    sort: sorting[0]?.id ?? defaultSort,
    order: sorting[0]?.desc ? ("desc" as const) : ("asc" as const),
    setPageIndex,
    updateDraftFilters,
    applyFilters,
    removeFilters,
    resetFilters,
    handleSortingChange,
    handlePageSizeChange,
  }
}

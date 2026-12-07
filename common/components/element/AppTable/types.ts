import type { ReactNode } from "react"
import type { ColumnDef, RowData, SortingState } from "@tanstack/react-table"

export type AppTableMobilePriority = "primary" | "secondary" | "hidden"

declare module "@tanstack/react-table" {
  // Generic parameters are required to match TanStack Table's declaration.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    mobile?: AppTableMobilePriority
  }
}

export type AppTablePagination = {
  pageIndex: number
  pageSize: number
  pageCount?: number
  onPageChange?: (page: number) => void
  onPageSizeChange?: (size: number) => void
}

export type AppTableVirtualization = {
  maxHeight?: number
  estimateRowHeight?: number
  overscan?: number
}

export type AppTableProps<TData, TValue> = {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  showRowNumber?: boolean
  isLoading?: boolean
  errorState?: ReactNode
  emptyState?: ReactNode
  emptyMessage?: string
  onClearFilters?: () => void
  pagination?: AppTablePagination
  virtualization?: AppTableVirtualization
  initialSorting?: SortingState
  onSortingChange?: (sorting: SortingState) => void
  headerActions?: Partial<Record<string, ReactNode>>
  cacheName?: string
  pinStart?: string
  pinEnd?: string
  enableColumnResizing?: boolean
  onRowClick?: (row: TData) => void
  className?: string
}

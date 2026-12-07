"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import {
  type Column,
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type PaginationState,
  type SortingState,
  useReactTable,
} from "@tanstack/react-table"
import { useVirtualizer } from "@tanstack/react-virtual"
import { ArrowDown, ArrowUp, SearchIcon } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import { useStore } from "zustand"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/common/components/basic/table"
import { cn } from "@/common/lib/utils"
import { getDirection } from "@/common/i18n/utils"
import AppButton from "../AppButton"
import AppScrollArea from "../AppScrollArea"
import AppSkeleton from "../AppSkeleton"
import { AppTablePagination } from "./AppTablePagination"
import { createAppTableStore } from "./AppTableStore"
import type { AppTableProps } from "./types"

function getPinnedColumnStyles<TData>(column: Column<TData, unknown>) {
  const pinnedSide = column.getIsPinned()

  if (!pinnedSide) return undefined

  return {
    position: "sticky" as const,
    [pinnedSide]:
      pinnedSide === "left"
        ? column.getStart("left")
        : column.getAfter("right"),
    zIndex: 2,
  }
}

function getMobileColumnClassName<TData>(column: Column<TData, unknown>) {
  switch (column.columnDef.meta?.mobile) {
    case "secondary":
      return "hidden sm:table-cell"
    case "hidden":
      return "hidden md:table-cell"
    default:
      return undefined
  }
}

export function AppTable<TData, TValue>({
  columns,
  data,
  showRowNumber = true,
  isLoading = false,
  errorState,
  emptyState,
  emptyMessage,
  onClearFilters,
  pagination,
  virtualization,
  initialSorting = [],
  onSortingChange,
  headerActions,
  cacheName,
  pinStart,
  pinEnd,
  enableColumnResizing = true,
  onRowClick,
  className,
}: AppTableProps<TData, TValue>) {
  const tableContainerRef = useRef<HTMLDivElement>(null)
  const [tableStore] = useState(() => createAppTableStore(cacheName))
  const LOADING_ROW_COUNT = pagination?.pageSize ?? 5

  useEffect(() => {
    if (!cacheName) return

    const persistedStore = tableStore as typeof tableStore & {
      persist: { rehydrate: () => void }
    }

    persistedStore.persist.rehydrate()
  }, [cacheName, tableStore])
  const [sorting, setSorting] = useState<SortingState>(initialSorting)
  const columnSizing = useStore(tableStore, (state) => state.columnSizing)
  const columnVisibility = useStore(
    tableStore,
    (state) => state.columnVisibility
  )
  const [internalPagination, setInternalPagination] = useState<PaginationState>(
    {
      pageIndex: pagination?.pageIndex ?? 0,
      pageSize: pagination?.pageSize ?? 10,
    }
  )
  const t = useTranslations("Common.table")
  const locale = useLocale()
  const direction = getDirection(locale)
  const paginationState: PaginationState = pagination
    ? {
        pageIndex: pagination.onPageChange
          ? pagination.pageIndex
          : internalPagination.pageIndex,
        pageSize: pagination.onPageSizeChange
          ? pagination.pageSize
          : internalPagination.pageSize,
      }
    : { pageIndex: 0, pageSize: data.length || 1 }
  const tableColumns = useMemo<ColumnDef<TData, TValue>[]>(
    () => [
      ...(showRowNumber
        ? [
            {
              id: "rowNumber",
              header: t("rowNumber"),
              cell: ({ row }) =>
                row.index +
                1 +
                paginationState.pageIndex * paginationState.pageSize,
              enableSorting: false,
              enableResizing: false,
              size: 64,
              minSize: 64,
              maxSize: 64,
            } as ColumnDef<TData, TValue>,
          ]
        : []),
      ...columns,
    ],
    [
      columns,
      paginationState.pageIndex,
      paginationState.pageSize,
      showRowNumber,
      t,
    ]
  )

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table returns a mutable table instance by design.
  const table = useReactTable({
    data,
    columns: tableColumns,
    state: {
      sorting,
      pagination: paginationState,
      columnSizing,
      columnVisibility,
      columnPinning:
        pinStart || pinEnd
          ? direction === "rtl"
            ? {
                ...(pinStart ? { right: [pinStart] } : {}),
                ...(pinEnd ? { left: [pinEnd] } : {}),
              }
            : {
                ...(pinStart ? { left: [pinStart] } : {}),
                ...(pinEnd ? { right: [pinEnd] } : {}),
              }
          : {},
    },
    pageCount: pagination?.pageCount,
    manualPagination: pagination?.pageCount !== undefined,
    manualSorting: Boolean(onSortingChange),
    onSortingChange: (updater) => {
      const next = typeof updater === "function" ? updater(sorting) : updater

      setSorting(next)
      onSortingChange?.(next)
    },
    onPaginationChange: (updater) => {
      const next =
        typeof updater === "function" ? updater(paginationState) : updater

      setInternalPagination(next)

      if (pagination && next.pageIndex !== paginationState.pageIndex) {
        pagination.onPageChange?.(next.pageIndex)
      }
      if (pagination && next.pageSize !== paginationState.pageSize) {
        pagination.onPageSizeChange?.(next.pageSize)
      }
    },
    onColumnSizingChange: (updater) => {
      const current = tableStore.getState().columnSizing
      const columnSizing =
        typeof updater === "function" ? updater(current) : updater

      tableStore.getState().setColumnSizing(columnSizing)
    },
    onColumnVisibilityChange: (updater) => {
      const current = tableStore.getState().columnVisibility
      const columnVisibility =
        typeof updater === "function" ? updater(current) : updater

      tableStore.getState().setColumnVisibility(columnVisibility)
    },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    columnResizeMode: "onChange",
    enableColumnResizing,
    defaultColumn: { minSize: 110, maxSize: 800 },
  })

  const visibleColumns = table.getVisibleLeafColumns()
  const rows = table.getRowModel().rows
  const rowVirtualizer = useVirtualizer({
    count: virtualization && !isLoading ? rows.length : 0,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => virtualization?.estimateRowHeight ?? 48,
    overscan: virtualization?.overscan ?? 8,
    getItemKey: (index) => rows[index]?.id ?? index,
  })
  const virtualRows = rowVirtualizer.getVirtualItems()
  const topPadding = virtualRows[0]?.start ?? 0
  const bottomPadding =
    rowVirtualizer.getTotalSize() - (virtualRows.at(-1)?.end ?? 0)

  return (
    <div
      ref={tableContainerRef}
      dir={direction}
      className={cn(
        "w-full min-w-full border bg-card",
        virtualization && "overflow-y-auto",
        className
      )}
      style={
        virtualization
          ? { maxHeight: virtualization.maxHeight ?? 480 }
          : undefined
      }
    >
      <AppScrollArea
        orientation="horizontal"
        scrollbarType="always"
        className="w-full"
        dir={direction}
      >
        <Table className="min-w-full border-separate border-spacing-0">
          <TableHeader className="h-11 bg-muted/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    className={cn(
                      "relative",
                      getMobileColumnClassName(header.column),
                      header.column.getIsPinned() && "bg-muted/50"
                    )}
                    style={{
                      width: header.getSize(),
                      ...getPinnedColumnStyles(header.column),
                    }}
                  >
                    {header.isPlaceholder ? null : (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          className={cn(
                            "flex min-w-0 flex-1 items-center gap-1 text-start",
                            header.column.getCanSort() &&
                              "cursor-pointer select-none hover:text-foreground"
                          )}
                          onClick={header.column.getToggleSortingHandler()}
                          disabled={!header.column.getCanSort()}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                          {header.column.getIsSorted() === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : header.column.getIsSorted() === "desc" ? (
                            <ArrowDown className="size-3" />
                          ) : null}
                        </button>
                        {headerActions?.[header.column.id]}
                      </div>
                    )}
                    {enableColumnResizing && header.column.getCanResize() && (
                      <div
                        role="separator"
                        aria-orientation="vertical"
                        className="absolute inset-y-0 inset-e-0 w-1 cursor-col-resize touch-none bg-border opacity-0 transition-opacity select-none hover:opacity-100 data-[resizing=true]:opacity-100"
                        data-resizing={header.column.getIsResizing()}
                        onDoubleClick={() => header.column.resetSize()}
                        onMouseDown={header.getResizeHandler()}
                        onTouchStart={header.getResizeHandler()}
                      />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: LOADING_ROW_COUNT }, (_, rowIndex) => (
                <TableRow key={rowIndex} className="hover:bg-transparent">
                  {visibleColumns.map((column) => (
                    <TableCell
                      key={column.id}
                      className={getMobileColumnClassName(column)}
                    >
                      <AppSkeleton className="h-3 w-full rounded-2xl" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : errorState ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={visibleColumns.length}
                  className="h-96 text-center text-base text-app-title"
                >
                  {errorState}
                </TableCell>
              </TableRow>
            ) : rows.length ? (
              virtualization && virtualRows.length ? (
                <>
                  {topPadding > 0 && (
                    <TableRow className="border-0 hover:bg-transparent">
                      <TableCell
                        colSpan={visibleColumns.length}
                        style={{ height: topPadding }}
                      />
                    </TableRow>
                  )}
                  {virtualRows.map((virtualRow) => {
                    const row = rows[virtualRow.index]

                    return (
                      <TableRow
                        key={row.id}
                        ref={rowVirtualizer.measureElement}
                        data-index={virtualRow.index}
                        className={cn(onRowClick && "cursor-pointer")}
                        onClick={() => onRowClick?.(row.original)}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell
                            key={cell.id}
                            style={{
                              width: cell.column.getSize(),
                              ...getPinnedColumnStyles(cell.column),
                            }}
                            className={cn(
                              getMobileColumnClassName(cell.column),
                              cell.column.getIsPinned() && "bg-background"
                            )}
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    )
                  })}
                  {bottomPadding > 0 && (
                    <TableRow className="border-0 hover:bg-transparent">
                      <TableCell
                        colSpan={visibleColumns.length}
                        style={{ height: bottomPadding }}
                      />
                    </TableRow>
                  )}
                </>
              ) : (
                rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className={cn(onRowClick && "cursor-pointer")}
                    onClick={() => onRowClick?.(row.original)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        style={{
                          width: cell.column.getSize(),
                          ...getPinnedColumnStyles(cell.column),
                        }}
                        className={cn(
                          getMobileColumnClassName(cell.column),
                          cell.column.getIsPinned() && "bg-background"
                        )}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={visibleColumns.length}
                  className="h-96 text-center text-base text-app-title"
                >
                  {emptyState ?? (
                    <div className="flex w-full flex-col items-center gap-2">
                      <span className="grid size-12 place-items-center rounded-full bg-icon-background text-app-foreground">
                        <SearchIcon className="size-6" aria-hidden="true" />
                      </span>
                      <p>{emptyMessage ?? t("noData")}</p>
                      {onClearFilters && (
                        <AppButton
                          className="mt-2"
                          variant="link"
                          onClick={onClearFilters}
                        >
                          {t("clearFilters")}
                        </AppButton>
                      )}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </AppScrollArea>
      {pagination && !errorState && (
        <AppTablePagination pagination={pagination} table={table} />
      )}
    </div>
  )
}

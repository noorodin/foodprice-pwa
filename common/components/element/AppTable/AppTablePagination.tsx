"use client"

import type { Table } from "@tanstack/react-table"
import { useLocale, useTranslations } from "next-intl"

import {
  AppPagination,
  getAppPaginationTableProps,
} from "@/common/components/element/AppPagination"
import AppSelect from "@/common/components/element/AppSelect"
import { getDirection } from "@/common/i18n/utils"
import { APP_TABLE_PAGE_SIZES } from "./constants"
import type { AppTablePagination as AppTablePaginationProps } from "./types"

type Props<TData> = {
  pagination: AppTablePaginationProps
  table: Table<TData>
}

export function AppTablePagination<TData>({ pagination, table }: Props<TData>) {
  const locale = useLocale()
  const t = useTranslations("Common.table")
  const direction = getDirection(locale)
  const pageCount = table.getPageCount()

  return (
    <div
      dir={direction}
      className="flex min-h-16 flex-col-reverse gap-3 border-t px-2 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between md:px-6"
    >
      <div className="flex items-center justify-center gap-2 text-xs text-app-foreground sm:justify-start">
        <span>{t("rowsPerPage")}</span>
        <AppSelect
          value={String(pagination.pageSize)}
          ariaLabel={t("rowsPerPage")}
          options={APP_TABLE_PAGE_SIZES.map((size) => ({
            label: String(size),
            value: String(size),
          }))}
          onChange={(value) => table.setPageSize(Number(value))}
          className="h-8! text-[0.8rem]"
        />
      </div>
      <div className="flex flex-col-reverse items-center gap-4 sm:flex-row md:gap-2">
        <span className="text-center text-xs whitespace-nowrap text-app-foreground sm:min-w-30">
          {t("page")} {pagination.pageIndex + 1} {t("of")} {pageCount}
        </span>
        <AppPagination
          {...getAppPaginationTableProps(table)}
          className="mx-0 w-auto!"
        />
      </div>
    </div>
  )
}

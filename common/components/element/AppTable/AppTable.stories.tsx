import { type ReactNode, useMemo, useState } from "react"
import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import type { ColumnDef } from "@tanstack/react-table"
import { parseISO } from "date-fns"
import { MoreVertical, Pencil, Trash2 } from "lucide-react"
import { useLocale, useTranslations } from "next-intl"

import { AppAlertDialog } from "@/common/components/element/AppAlertDialog"
import AppBadge from "@/common/components/element/AppBadge"
import AppButton from "@/common/components/element/AppButton"
import AppCheckBox from "@/common/components/element/AppCheckbox"
import { AppDatePicker } from "@/common/components/element/AppDatePicker"
import AppDialog, {
  AppDialogActionFooter,
} from "@/common/components/element/AppDialog"
import AppInput from "@/common/components/element/AppInput"
import { AppPopover } from "@/common/components/element/AppPopover"
import { AppTable } from "./AppTable"

type Subscriber = {
  id: string
  name: string
  subscription: string
  amount: number
  status: "active" | "pending"
  createdAt?: string
}

function SubscriberStatusBadge({ status }: { status: Subscriber["status"] }) {
  const t = useTranslations("Storybook.table")

  return (
    <AppBadge variant={status === "active" ? "success" : "warning"}>
      {t(`status.${status}`)}
    </AppBadge>
  )
}

function SubscriberSubscriptionBadge({ children }: { children: ReactNode }) {
  return <AppBadge variant="info">{children}</AppBadge>
}

function TableStory({
  state,
}: {
  state: "default" | "pagination" | "loading" | "empty"
}) {
  const t = useTranslations("Storybook.table")
  const locale = useLocale()
  const [pageIndex, setPageIndex] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const records: Subscriber[] = [
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
    },
    {
      id: t("records.1.id"),
      name: t("records.1.name"),
      subscription: t("records.1.subscription"),
      amount: 890000,
      status: "pending",
    },
    {
      id: t("records.2.id"),
      name: t("records.2.name"),
      subscription: t("records.2.subscription"),
      amount: 2100000,
      status: "active",
    },
  ]
  const rows = Array.from({ length: 4 }, (_, group) =>
    records.map((record) => ({ ...record, id: `${record.id}${group + 1}` }))
  ).flat()
  const pageCount = Math.ceil(rows.length / pageSize)
  const pageRows = rows.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize)
  const columns: ColumnDef<Subscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    {
      accessorKey: "amount",
      header: t("columns.amount"),
      cell: ({ row }) =>
        new Intl.NumberFormat(locale, {
          style: "currency",
          currency: "IRR",
          maximumFractionDigits: 0,
        }).format(row.original.amount),
    },
    {
      accessorKey: "status",
      header: t("columns.status"),
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
  ]

  return (
    <AppTable
      columns={columns}
      data={state === "empty" ? [] : state === "pagination" ? pageRows : rows}
      isLoading={state === "loading"}
      emptyMessage={state === "empty" ? t("empty") : undefined}
      pagination={
        state === "pagination"
          ? {
              pageIndex,
              pageSize,
              pageCount,
              onPageChange: setPageIndex,
              onPageSizeChange: (size) => {
                setPageSize(size)
                setPageIndex(0)
              },
            }
          : undefined
      }
    />
  )
}

function MobileColumnsTableStory({
  priority,
}: {
  priority?: "primary" | "secondary" | "hidden"
}) {
  const t = useTranslations("Storybook.table")
  const rows: Subscriber[] = [
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
    },
    {
      id: t("records.1.id"),
      name: t("records.1.name"),
      subscription: t("records.1.subscription"),
      amount: 890000,
      status: "pending",
    },
  ]
  const columns: ColumnDef<Subscriber>[] = [
    {
      accessorKey: "id",
      header: t("columns.id"),
      meta: { mobile: priority ?? "hidden" },
    },
    {
      accessorKey: "name",
      header: t("columns.name"),
      meta: { mobile: priority ?? "primary" },
    },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      meta: { mobile: priority ?? "secondary" },
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    {
      accessorKey: "status",
      header: t("columns.status"),
      meta: { mobile: priority ?? "primary" },
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
  ]

  return <AppTable columns={columns} data={rows} />
}

function FilterableTableStory() {
  const t = useTranslations("Storybook.table")
  const [filter, setFilter] = useState("")
  const rows: Subscriber[] = [
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
    },
    {
      id: t("records.1.id"),
      name: t("records.1.name"),
      subscription: t("records.1.subscription"),
      amount: 890000,
      status: "pending",
    },
    {
      id: t("records.2.id"),
      name: t("records.2.name"),
      subscription: t("records.2.subscription"),
      amount: 2100000,
      status: "active",
    },
  ]
  const columns: ColumnDef<Subscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    {
      accessorKey: "status",
      header: t("columns.status"),
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
  ]
  const filteredRows = rows.filter((row) =>
    `${row.id}${row.name}${row.subscription}`
      .toLocaleLowerCase()
      .includes(filter.toLocaleLowerCase())
  )

  return (
    <div className="space-y-3">
      <AppInput
        aria-label={t("filter.label")}
        placeholder={t("filter.placeholder")}
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <AppTable columns={columns} data={filteredRows} />
    </div>
  )
}

function HeaderFilterPopover({
  label,
  children,
  onApply,
  onRemove,
}: {
  label: string
  children: ReactNode
  onApply: () => void
  onRemove: () => void
}) {
  const t = useTranslations("Storybook.table.headerFilters")
  const [open, setOpen] = useState(false)

  return (
    <AppPopover
      open={open}
      onOpenChange={setOpen}
      trigger={
        <AppButton
          aria-label={t("open", { column: label })}
          variant="ghost"
          size="icon-xs"
        >
          <MoreVertical />
        </AppButton>
      }
      className="w-64"
    >
      <div className="space-y-3">
        <p className="font-medium">{label}</p>
        {children}
        <div className="flex items-center justify-between border-t pt-3">
          <AppButton
            content={t("remove")}
            variant="ghost"
            size="sm"
            onClick={() => {
              onRemove()
              setOpen(false)
            }}
          />
          <AppButton
            content={t("apply")}
            size="sm"
            onClick={() => {
              onApply()
              setOpen(false)
            }}
          />
        </div>
      </div>
    </AppPopover>
  )
}

function HeaderFiltersTableStory() {
  const t = useTranslations("Storybook.table")
  const [draftId, setDraftId] = useState("")
  const [draftName, setDraftName] = useState("")
  const [draftSubscription, setDraftSubscription] = useState("")
  const [draftAmountMin, setDraftAmountMin] = useState("")
  const [draftAmountMax, setDraftAmountMax] = useState("")
  const [draftCreatedFrom, setDraftCreatedFrom] = useState<Date>()
  const [draftCreatedTo, setDraftCreatedTo] = useState<Date>()
  const [draftStatuses, setDraftStatuses] = useState<Subscriber["status"][]>([])
  const [name, setName] = useState("")
  const [id, setId] = useState("")
  const [subscription, setSubscription] = useState("")
  const [amountMin, setAmountMin] = useState("")
  const [amountMax, setAmountMax] = useState("")
  const [createdFrom, setCreatedFrom] = useState<Date>()
  const [createdTo, setCreatedTo] = useState<Date>()
  const [statuses, setStatuses] = useState<Subscriber["status"][]>([])
  const rows: Subscriber[] = [
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
      createdAt: "2026-09-02",
    },
    {
      id: t("records.1.id"),
      name: t("records.1.name"),
      subscription: t("records.1.subscription"),
      amount: 890000,
      status: "pending",
      createdAt: "2026-09-10",
    },
    {
      id: t("records.2.id"),
      name: t("records.2.name"),
      subscription: t("records.2.subscription"),
      amount: 2100000,
      status: "active",
      createdAt: "2026-09-18",
    },
  ]
  const filteredRows = rows.filter(
    (row) =>
      row.id.toLocaleLowerCase().includes(id.toLocaleLowerCase()) &&
      row.name.toLocaleLowerCase().includes(name.toLocaleLowerCase()) &&
      row.subscription
        .toLocaleLowerCase()
        .includes(subscription.toLocaleLowerCase()) &&
      (!amountMin || row.amount >= Number(amountMin)) &&
      (!amountMax || row.amount <= Number(amountMax)) &&
      (!createdFrom ||
        parseISO(row.createdAt ?? "").getTime() >= createdFrom.getTime()) &&
      (!createdTo ||
        parseISO(row.createdAt ?? "").getTime() <= createdTo.getTime()) &&
      (statuses.length === 0 || statuses.includes(row.status))
  )
  const columns: ColumnDef<Subscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    { accessorKey: "amount", header: t("columns.amount") },
    {
      accessorKey: "status",
      header: t("columns.status"),
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
    {
      accessorKey: "createdAt",
      header: t("headerFilters.createdAt"),
      cell: ({ row }) => row.original.createdAt,
    },
  ]

  return (
    <AppTable
      columns={columns}
      data={filteredRows}
      headerActions={{
        id: (
          <HeaderFilterPopover
            label={t("columns.id")}
            onApply={() => setId(draftId)}
            onRemove={() => {
              setDraftId("")
              setId("")
            }}
          >
            <AppInput
              name="header-filter-id"
              aria-label={t("columns.id")}
              placeholder={t("headerFilters.idPlaceholder")}
              value={draftId}
              onChange={(event) => setDraftId(event.target.value)}
            />
          </HeaderFilterPopover>
        ),
        name: (
          <HeaderFilterPopover
            label={t("columns.name")}
            onApply={() => setName(draftName)}
            onRemove={() => {
              setDraftName("")
              setName("")
            }}
          >
            <AppInput
              name="header-filter-name"
              aria-label={t("columns.name")}
              placeholder={t("headerFilters.namePlaceholder")}
              value={draftName}
              onChange={(event) => setDraftName(event.target.value)}
            />
          </HeaderFilterPopover>
        ),
        subscription: (
          <HeaderFilterPopover
            label={t("columns.subscription")}
            onApply={() => setSubscription(draftSubscription)}
            onRemove={() => {
              setDraftSubscription("")
              setSubscription("")
            }}
          >
            <AppInput
              name="header-filter-subscription"
              aria-label={t("columns.subscription")}
              placeholder={t("headerFilters.subscriptionPlaceholder")}
              value={draftSubscription}
              onChange={(event) => setDraftSubscription(event.target.value)}
            />
          </HeaderFilterPopover>
        ),
        amount: (
          <HeaderFilterPopover
            label={t("columns.amount")}
            onApply={() => {
              setAmountMin(draftAmountMin)
              setAmountMax(draftAmountMax)
            }}
            onRemove={() => {
              setDraftAmountMin("")
              setDraftAmountMax("")
              setAmountMin("")
              setAmountMax("")
            }}
          >
            <AppInput
              name="header-filter-amount-min"
              aria-label={t("headerFilters.amountMin")}
              placeholder={t("headerFilters.amountMin")}
              numeric
              value={draftAmountMin}
              onChange={(event) => setDraftAmountMin(event.target.value)}
            />
            <AppInput
              name="header-filter-amount-max"
              aria-label={t("headerFilters.amountMax")}
              placeholder={t("headerFilters.amountMax")}
              numeric
              value={draftAmountMax}
              onChange={(event) => setDraftAmountMax(event.target.value)}
            />
          </HeaderFilterPopover>
        ),
        status: (
          <HeaderFilterPopover
            label={t("columns.status")}
            onApply={() => setStatuses(draftStatuses)}
            onRemove={() => {
              setDraftStatuses([])
              setStatuses([])
            }}
          >
            <div className="space-y-2">
              {(["active", "pending"] as const).map((status) => (
                <AppCheckBox
                  key={status}
                  name={`header-filter-status-${status}`}
                  label={t(`status.${status}`)}
                  value={draftStatuses.includes(status)}
                  onChange={(checked) =>
                    setDraftStatuses((current) =>
                      checked === true
                        ? [...current, status]
                        : current.filter((value) => value !== status)
                    )
                  }
                />
              ))}
            </div>
          </HeaderFilterPopover>
        ),
        createdAt: (
          <HeaderFilterPopover
            label={t("headerFilters.createdAt")}
            onApply={() => {
              setCreatedFrom(draftCreatedFrom)
              setCreatedTo(draftCreatedTo)
            }}
            onRemove={() => {
              setDraftCreatedFrom(undefined)
              setDraftCreatedTo(undefined)
              setCreatedFrom(undefined)
              setCreatedTo(undefined)
            }}
          >
            <AppDatePicker
              name="header-filter-created-from"
              ariaLabel={t("headerFilters.createdFrom")}
              placeholder={t("headerFilters.createdFrom")}
              value={draftCreatedFrom}
              onChange={setDraftCreatedFrom}
            />
            <AppDatePicker
              name="header-filter-created-to"
              ariaLabel={t("headerFilters.createdTo")}
              placeholder={t("headerFilters.createdTo")}
              value={draftCreatedTo}
              onChange={setDraftCreatedTo}
            />
          </HeaderFilterPopover>
        ),
      }}
    />
  )
}

function ActionTableStory() {
  const t = useTranslations("Storybook.table")
  const [rows, setRows] = useState<Subscriber[]>([
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
    },
    {
      id: t("records.1.id"),
      name: t("records.1.name"),
      subscription: t("records.1.subscription"),
      amount: 890000,
      status: "pending",
    },
  ])
  const [editing, setEditing] = useState<Subscriber>()
  const [editingName, setEditingName] = useState("")
  const [deleting, setDeleting] = useState<Subscriber>()
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState("")

  const saveSubscriber = async () => {
    if (!editing) return

    setIsSaving(true)
    setError("")
    try {
      const response = await fetch(`/api/items/${editing.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editingName }),
      })

      if (!response.ok) throw new Error("requestFailed")

      const { data: updatedSubscriber } = await response.json()
      setRows((current) =>
        current.map((row) =>
          row.id === updatedSubscriber.id
            ? { ...row, name: updatedSubscriber.name }
            : row
        )
      )
      setEditing(undefined)
    } catch {
      setError(t("actions.requestFailed"))
    } finally {
      setIsSaving(false)
    }
  }

  const deleteSubscriber = async () => {
    if (!deleting) return

    setError("")
    try {
      const response = await fetch(`/api/items/${deleting.id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        setError(t("actions.requestFailed"))
        return
      }

      setRows((current) => current.filter((row) => row.id !== deleting.id))
      setDeleting(undefined)
    } catch {
      setError(t("actions.requestFailed"))
    }
  }

  const columns: ColumnDef<Subscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    { accessorKey: "subscription", header: t("columns.subscription") },
    {
      id: "actions",
      header: t("actions.column"),
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <AppButton
            aria-label={t("actions.edit", { name: row.original.name })}
            size="icon-xs"
            variant="ghost"
            onClick={(event) => {
              event.stopPropagation()
              setEditingName(row.original.name)
              setEditing(row.original)
            }}
          >
            <Pencil />
          </AppButton>
          <AppButton
            aria-label={t("actions.delete", { name: row.original.name })}
            size="icon-xs"
            variant="ghost"
            onClick={(event) => {
              event.stopPropagation()
              setDeleting(row.original)
            }}
          >
            <Trash2 />
          </AppButton>
        </div>
      ),
    },
  ]

  return (
    <>
      {error && <p className="mb-3 text-sm text-destructive">{error}</p>}
      <AppTable columns={columns} data={rows} />
      <AppDialog
        open={Boolean(editing)}
        onOpenChange={(open) => !open && setEditing(undefined)}
        title={t("actions.editDialog.title")}
        description={t("actions.editDialog.description")}
        footer={
          <AppDialogActionFooter
            cancelText={t("actions.cancel")}
            confirmText={t("actions.save")}
            isLoading={isSaving}
            isConfirmDisabled={!editingName.trim()}
            onCancel={() => setEditing(undefined)}
            onConfirm={saveSubscriber}
          />
        }
      >
        <AppInput
          name="edit-subscriber-name"
          label={t("actions.editDialog.name")}
          value={editingName}
          onChange={(event) => setEditingName(event.target.value)}
        />
      </AppDialog>
      <AppAlertDialog
        open={Boolean(deleting)}
        onOpenChange={(open) => !open && setDeleting(undefined)}
        title={t("actions.deleteDialog.title", { name: deleting?.name ?? "" })}
        description={t("actions.deleteDialog.description")}
        confirmText={t("actions.deleteDialog.confirm")}
        cancelText={t("actions.cancel")}
        variant="destructive"
        onConfirm={deleteSubscriber}
      />
    </>
  )
}

type WideSubscriber = Subscriber & {
  email: string
  phone: string
  city: string
  address: string
  paymentMethod: string
  lastPayment: string
  report: string
}

function WideTableStory() {
  const t = useTranslations("Storybook.table")
  const rows: WideSubscriber[] = [
    {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
      amount: 1250000,
      status: "active",
      email: t("wide.values.email"),
      phone: t("wide.values.phone"),
      city: t("wide.values.city"),
      address: t("wide.values.address"),
      paymentMethod: t("wide.values.paymentMethod"),
      lastPayment: t("wide.values.lastPayment"),
      report: t("wide.values.report"),
    },
  ]
  const columns: ColumnDef<WideSubscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    { accessorKey: "email", header: t("wide.columns.email") },
    { accessorKey: "phone", header: t("wide.columns.phone") },
    { accessorKey: "city", header: t("wide.columns.city") },
    { accessorKey: "address", header: t("wide.columns.address") },
    { accessorKey: "paymentMethod", header: t("wide.columns.paymentMethod") },
    { accessorKey: "lastPayment", header: t("wide.columns.lastPayment") },
    { accessorKey: "report", header: t("wide.columns.report") },
    {
      accessorKey: "status",
      header: t("columns.status"),
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
  ]

  return <AppTable columns={columns} data={rows} />
}

function VirtualizedTableStory() {
  const t = useTranslations("Storybook.table")
  const rows = useMemo(() => {
    const record = {
      id: t("records.0.id"),
      name: t("records.0.name"),
      subscription: t("records.0.subscription"),
    }

    return Array.from({ length: 1000 }, (_, index): Subscriber => ({
      ...record,
      id: `${record.id}${index + 1}`,
      amount: 1250000 + index,
      status: index % 2 === 0 ? "active" : "pending",
    }))
  }, [t])
  const columns: ColumnDef<Subscriber>[] = [
    { accessorKey: "id", header: t("columns.id") },
    { accessorKey: "name", header: t("columns.name") },
    {
      accessorKey: "subscription",
      header: t("columns.subscription"),
      cell: ({ row }) => (
        <SubscriberSubscriptionBadge>
          {row.original.subscription}
        </SubscriberSubscriptionBadge>
      ),
    },
    { accessorKey: "amount", header: t("columns.amount") },
    {
      accessorKey: "status",
      header: t("columns.status"),
      cell: ({ row }) => <SubscriberStatusBadge status={row.original.status} />,
    },
    {
      id: "actions",
      header: t("actions.column"),
      enableSorting: false,
      cell: ({ row }) => (
        <div className="flex items-center gap-1">
          <AppButton
            aria-label={t("actions.edit", { name: row.original.name })}
            size="icon-xs"
            variant="ghost"
            onClick={(event) => event.stopPropagation()}
          >
            <Pencil />
          </AppButton>
          <AppButton
            aria-label={t("actions.delete", { name: row.original.name })}
            size="icon-xs"
            variant="ghost"
            onClick={(event) => event.stopPropagation()}
          >
            <Trash2 />
          </AppButton>
        </div>
      ),
    },
  ]

  return (
    <AppTable
      columns={columns}
      data={rows}
      virtualization={{ maxHeight: 480, estimateRowHeight: 48, overscan: 10 }}
    />
  )
}

const meta = {
  title: "Elements/AppTable",
  component: AppTable,
  args: { columns: [], data: [] },
} satisfies Meta<typeof AppTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { render: () => <TableStory state="default" /> }
export const WithPagination: Story = {
  render: () => <TableStory state="pagination" />,
}
export const MobileColumnPriorities: Story = {
  render: () => <MobileColumnsTableStory />,
  globals: { viewport: { value: "375-667" } },
}
export const MobilePrimaryColumns: Story = {
  render: () => <MobileColumnsTableStory priority="primary" />,
  globals: { viewport: { value: "375-667" } },
}
export const MobileSecondaryColumns: Story = {
  render: () => <MobileColumnsTableStory priority="secondary" />,
  globals: { viewport: { value: "640-960" } },
}
export const MobileHiddenColumns: Story = {
  render: () => <MobileColumnsTableStory priority="hidden" />,
  globals: { viewport: { value: "768-1024" } },
}
export const Loading: Story = { render: () => <TableStory state="loading" /> }
export const Empty: Story = { render: () => <TableStory state="empty" /> }
export const WithFilter: Story = { render: () => <FilterableTableStory /> }
export const HeaderFilters: Story = {
  render: () => <HeaderFiltersTableStory />,
}
export const WithActions: Story = { render: () => <ActionTableStory /> }
export const WideTable: Story = { render: () => <WideTableStory /> }
export const Virtualized: Story = {
  render: () => <VirtualizedTableStory />,
}

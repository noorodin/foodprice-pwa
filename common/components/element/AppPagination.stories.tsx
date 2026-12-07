import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"

import { AppPagination, type AppPaginationProps } from "./AppPagination"

type PaginationStoryProps = Pick<AppPaginationProps, "pageCount" | "pageIndex">

function PaginationStory({ pageCount, pageIndex }: PaginationStoryProps) {
  const [currentPage, setCurrentPage] = useState(pageIndex)
  return (
    <AppPagination
      pageIndex={currentPage}
      pageCount={pageCount}
      onPageChange={setCurrentPage}
    />
  )
}

const meta = {
  title: "Elements/AppPagination",
  component: AppPagination,
  args: {
    pageIndex: 0,
    pageCount: 1,
    onPageChange: () => undefined,
  },
} satisfies Meta<typeof AppPagination>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <PaginationStory pageCount={4} pageIndex={1} />,
}
export const WithEllipsis: Story = {
  render: () => <PaginationStory pageCount={20} pageIndex={9} />,
}
export const FirstPageDisabled: Story = {
  render: () => <PaginationStory pageCount={20} pageIndex={0} />,
}
export const LastPageDisabled: Story = {
  render: () => <PaginationStory pageCount={20} pageIndex={19} />,
}

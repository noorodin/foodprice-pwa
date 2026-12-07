import type { ColumnSizingState, VisibilityState } from "@tanstack/react-table"
import { createStore } from "zustand/vanilla"
import { createJSONStorage, persist } from "zustand/middleware"

type AppTableStoreState = {
  columnSizing: ColumnSizingState
  columnVisibility: VisibilityState
  setColumnSizing: (columnSizing: ColumnSizingState) => void
  setColumnVisibility: (columnVisibility: VisibilityState) => void
}

const emptyStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
}

const initialTableState = {
  columnSizing: {},
  columnVisibility: {},
}

export function createAppTableStore(cacheName?: string) {
  if (!cacheName) {
    return createStore<AppTableStoreState>((set) => ({
      ...initialTableState,
      setColumnSizing: (columnSizing) => set({ columnSizing }),
      setColumnVisibility: (columnVisibility) => set({ columnVisibility }),
    }))
  }

  return createStore<AppTableStoreState>()(
    persist(
      (set) => ({
        ...initialTableState,
        setColumnSizing: (columnSizing) => set({ columnSizing }),
        setColumnVisibility: (columnVisibility) => set({ columnVisibility }),
      }),
      {
        name: `app-table-${cacheName}`,
        storage: createJSONStorage(() =>
          typeof window === "undefined" ? emptyStorage : localStorage
        ),
        partialize: (state) => ({
          columnSizing: state.columnSizing,
          columnVisibility: state.columnVisibility,
        }),
        skipHydration: true,
      }
    )
  )
}
